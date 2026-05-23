import { useEffect, useMemo, useRef, useState } from 'react'
import { useMutation, useQuery } from 'convex/react'
import { useUIMessages } from '@convex-dev/agent/react'
import usePresence from '@convex-dev/presence/react'
import { UpdateBanner } from '@convex-dev/static-hosting/react'
import { api } from '../convex/_generated/api'
import type { Id } from '../convex/_generated/dataModel'
import type { FormEvent, PointerEvent as ReactPointerEvent } from 'react'
import './App.css'

type WindowKey = 'todos' | 'trash' | 'browser'
type WindowPosition = { x: number; y: number }
type WindowSize = { width: number; height: number }
type WindowPositions = Record<WindowKey, WindowPosition>
type WindowSizes = Record<WindowKey, WindowSize>
type WindowStack = Record<WindowKey, number>
type StickyColor = 'yellow' | 'blue' | 'green'
type DesktopIconKey = 'folder' | 'convex' | 'trash' | 'note' | 'editor' | 'stack' | 'browser'
type DesktopIconPositions = Record<DesktopIconKey, WindowPosition>
type ViewportSize = { width: number; height: number }

const ASK_PANEL_MIN_SIZE: WindowSize = { width: 320, height: 220 }
const ASK_FINDER_PROMPT_MAX_LENGTH = 1000
const SEARCH_QUERY_MAX_LENGTH = 80
const TODO_TEXT_MAX_LENGTH = 180
const STICKY_TEXT_MAX_LENGTH = 2000
const EDITOR_TITLE_MAX_LENGTH = 80
const EDITOR_CONTENT_MAX_LENGTH = 8000
const ASK_FINDER_CLIENT_KEY_STORAGE = 'finder9.askFinderClientKey'

const getInitialAskPanelSize = (): WindowSize => {
  const width = typeof window === 'undefined' ? 1280 : window.innerWidth
  const height = typeof window === 'undefined' ? 720 : window.innerHeight

  return {
    width: Math.min(720, Math.max(ASK_PANEL_MIN_SIZE.width, width - 32)),
    height: Math.min(360, Math.max(ASK_PANEL_MIN_SIZE.height, height - 160)),
  }
}

const MIN_WINDOW_SIZES: WindowSizes = {
  todos: { width: 360, height: 360 },
  trash: { width: 320, height: 300 },
  browser: { width: 360, height: 340 },
}

const getInitialPositions = (): WindowPositions => {
  const width = typeof window === 'undefined' ? 1280 : window.innerWidth

  if (width <= 720) {
    return {
      todos: { x: 10, y: 44 },
      trash: { x: 22, y: 72 },
      browser: { x: 18, y: 92 },
    }
  }

  return {
    todos: { x: 280, y: 76 },
    trash: { x: 420, y: 122 },
    browser: { x: 210, y: 112 },
  }
}

const getInitialSizes = (): WindowSizes => {
  const width = typeof window === 'undefined' ? 1280 : window.innerWidth
  const height = typeof window === 'undefined' ? 720 : window.innerHeight

  if (width <= 720) {
    return {
      todos: {
        width: Math.max(320, width - 20),
        height: Math.min(520, Math.max(360, height - 96)),
      },
      trash: {
        width: Math.max(300, width - 44),
        height: Math.min(420, Math.max(300, height - 126)),
      },
      browser: {
        width: Math.max(330, width - 24),
        height: Math.min(500, Math.max(340, height - 160)),
      },
    }
  }

  return {
    todos: { width: 760, height: 560 },
    trash: { width: 560, height: 430 },
    browser: { width: 700, height: 500 },
  }
}

const getInitialDesktopIconPositions = (): DesktopIconPositions => {
  const width = typeof window === 'undefined' ? 1280 : window.innerWidth
  const rightColumnX = Math.max(12, width - 160)

  if (width <= 720) {
    const leftX = 12
    const mobileX = Math.max(12, width - 104)
    return {
      convex: { x: mobileX, y: 48 },
      folder: { x: mobileX, y: 126 },
      trash: { x: mobileX, y: 204 },
      note: { x: leftX, y: 48 },
      editor: { x: leftX, y: 154 },
      stack: { x: leftX, y: 260 },
      browser: { x: leftX, y: 366 },
    }
  }

  return {
    convex: { x: rightColumnX, y: 48 },
    folder: { x: rightColumnX, y: 138 },
    trash: { x: rightColumnX, y: 228 },
    note: { x: rightColumnX, y: 318 },
    editor: { x: rightColumnX, y: 408 },
    stack: { x: rightColumnX, y: 508 },
    browser: { x: rightColumnX, y: 608 },
  }
}

const STACK_DOC_TITLE = 'Stack'
const STACK_DOC_REPO_URL = 'https://github.com/waynesutton/finder9'
const STACK_DOC_CONTENT = [
  {
    heading: 'What this is',
    body: 'Finder9 is a playful Mac OS 9-inspired workspace for todos, sticky notes, text editor docs, search, and an Ask Finder chat. It is built as a working app, not a static mockup.',
  },
  {
    heading: 'Frontend',
    body: 'The interface uses React, Vite, TypeScript, and CSS. The desktop, icons, title bars, scrollbars, Trash, and resize corners are all hand-built to feel like Finder 9 while still running in a modern browser.',
  },
  {
    heading: 'Convex backend',
    body: 'Convex stores and syncs todos, sticky notes, text editor documents, Trash state, search data, Presence rooms, and Agent chat messages. React components subscribe to Convex queries so windows update as data changes.',
  },
  {
    heading: 'Convex components',
    body: 'The app uses Static Hosting for deployment, Agent for Ask Finder chat, Presence for shared editor activity, Search for Finder-style lookup, and scheduled Cron jobs for the hourly demo reset.',
  },
  {
    heading: 'Cron reset',
    body: 'Every hour, a Convex cron job wipes demo todos, sticky notes, and editable text editor docs. This Stack doc is read-only local app content, so it stays available for visitors.',
  },
  {
    heading: 'Built with Codex',
    body: 'Codex helped design, implement, verify, and document the app while keeping the retro Finder UI consistent across the desktop, windows, icons, and AI chat surface.',
  },
]

const normalizeBrowserUrl = (value: string) => {
  const trimmed = value.trim()

  if (!trimmed) {
    return 'https://www.convex.dev/'
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed
  }

  return `https://${trimmed}`
}

const getBrowserPreview = (value: string) => {
  try {
    const url = new URL(value)
    const pathname = url.pathname === '/' ? 'Homepage' : url.pathname

    return {
      host: url.hostname.replace(/^www\./, ''),
      label: pathname,
      origin: url.origin,
      isValid: true,
    }
  } catch {
    return {
      host: 'Link Preview',
      label: value,
      origin: value,
      isValid: false,
    }
  }
}

const askFinderLinks = [
  { label: 'Convex Docs', url: 'https://docs.convex.dev/' },
  { label: 'Static Hosting', url: 'https://www.convex.dev/components/static-hosting' },
  { label: 'Codex', url: 'https://openai.com/codex/' },
]

const getAskFinderClientKey = () => {
  if (typeof window === 'undefined') {
    return 'server-render'
  }

  try {
    const existing = window.localStorage.getItem(ASK_FINDER_CLIENT_KEY_STORAGE)
    if (existing && /^[a-zA-Z0-9:_-]{8,160}$/.test(existing)) {
      return existing
    }

    const next =
      typeof window.crypto?.randomUUID === 'function'
        ? `visitor:${window.crypto.randomUUID()}`
        : `visitor:${Date.now()}-${Math.random().toString(36).slice(2, 12)}`

    window.localStorage.setItem(ASK_FINDER_CLIENT_KEY_STORAGE, next)
    return next
  } catch {
    return `visitor:${Date.now()}-${Math.random().toString(36).slice(2, 12)}`
  }
}

const getClientErrorMessage = (error: unknown, fallback: string) => {
  if (!(error instanceof Error)) {
    return fallback
  }

  return error.message.replace(/^Uncaught Error:\s*/, '')
}

const extractBrowserLinks = (text: string) => {
  const urls = new Set(
    text
      .match(/https?:\/\/[^\s)]+/g)
      ?.map((url) => url.replace(/[.,;!?]+$/, '')) ?? [],
  )

  return [...urls].slice(0, 4).flatMap((url) => {
    try {
      const parsed = new URL(url)
      return [{ label: parsed.hostname.replace(/^www\./, ''), url: parsed.toString() }]
    } catch {
      return []
    }
  })
}

const clampPositionToViewport = (
  position: WindowPosition,
  itemSize: WindowSize,
  minY = 34,
) => {
  const width = typeof window === 'undefined' ? 1280 : window.innerWidth
  const height = typeof window === 'undefined' ? 720 : window.innerHeight
  const maxX = Math.max(8, width - itemSize.width - 8)
  const maxY = Math.max(minY, height - itemSize.height - 8)

  return {
    x: Math.min(Math.max(8, position.x), maxX),
    y: Math.min(Math.max(minY, position.y), maxY),
  }
}

const clampWindowPosition = (x: number, y: number, element: HTMLElement) => {
  const maxX = Math.max(8, window.innerWidth - element.offsetWidth - 8)
  const maxY = Math.max(34, window.innerHeight - 80)

  return {
    x: Math.min(Math.max(8, x), maxX),
    y: Math.min(Math.max(34, y), maxY),
  }
}

const clampDesktopIconPosition = (x: number, y: number, element: HTMLElement) => {
  const maxX = Math.max(8, window.innerWidth - element.offsetWidth - 8)
  const maxY = Math.max(34, window.innerHeight - element.offsetHeight - 8)

  return {
    x: Math.min(Math.max(8, x), maxX),
    y: Math.min(Math.max(34, y), maxY),
  }
}

const clampWindowSize = (
  windowKey: WindowKey,
  width: number,
  height: number,
  position: WindowPosition,
) => {
  const minSize = MIN_WINDOW_SIZES[windowKey]
  const maxWidth = Math.max(minSize.width, window.innerWidth - position.x - 8)
  const maxHeight = Math.max(minSize.height, window.innerHeight - position.y - 8)

  return {
    width: Math.min(Math.max(minSize.width, width), maxWidth),
    height: Math.min(Math.max(minSize.height, height), maxHeight),
  }
}

const clampAskPanelSize = (width: number, height: number) => {
  const viewportWidth = typeof window === 'undefined' ? 1280 : window.innerWidth
  const viewportHeight = typeof window === 'undefined' ? 720 : window.innerHeight

  return {
    width: Math.min(Math.max(ASK_PANEL_MIN_SIZE.width, width), Math.max(ASK_PANEL_MIN_SIZE.width, viewportWidth - 24)),
    height: Math.min(Math.max(ASK_PANEL_MIN_SIZE.height, height), Math.max(ASK_PANEL_MIN_SIZE.height, viewportHeight - 96)),
  }
}

const clampAskPanelOffset = (position: WindowPosition, size: WindowSize) => {
  const viewportWidth = typeof window === 'undefined' ? 1280 : window.innerWidth
  const viewportHeight = typeof window === 'undefined' ? 720 : window.innerHeight
  const maxX = Math.max(0, (viewportWidth - size.width) / 2 - 8)
  const maxY = Math.max(120, viewportHeight - 160)

  return {
    x: Math.min(Math.max(position.x, -maxX), maxX),
    y: Math.min(Math.max(position.y, -220), maxY),
  }
}

const getNextHourlyWipe = () => {
  const next = new Date()
  next.setMinutes(0, 0, 0)
  next.setHours(next.getHours() + 1)
  return next
}

const getCountdownText = (target: Date) => {
  const remaining = Math.max(0, target.getTime() - Date.now())
  const minutes = Math.floor(remaining / 60000)
  const seconds = Math.floor((remaining % 60000) / 1000)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

function EditorPresence({ editorId, userName }: { editorId: string; userName: string }) {
  const users = usePresence(api.presence, `editor:${editorId}`, userName)
  const onlineUsers = users?.filter((user) => user.online) ?? []

  return (
    <div className="presence-strip" aria-label="Editor presence">
      {onlineUsers.length === 0 ? 'Only you are here' : `${onlineUsers.length} online`}
      <div className="presence-dots" aria-hidden="true">
        {onlineUsers.slice(0, 5).map((user) => (
          <span key={user.userId}>{user.userId.slice(-2).toUpperCase()}</span>
        ))}
      </div>
    </div>
  )
}

function DraftInput({
  ariaLabel,
  maxLength,
  value,
  onSave,
}: {
  ariaLabel: string
  maxLength?: number
  value: string
  onSave: (value: string) => void
}) {
  const [draft, setDraft] = useState(value)
  const focused = useRef(false)

  useEffect(() => {
    if (!focused.current) {
      setDraft(value)
    }
  }, [value])

  useEffect(() => {
    if (draft === value) {
      return
    }

    const timer = window.setTimeout(() => onSave(draft), 250)
    return () => window.clearTimeout(timer)
  }, [draft, onSave, value])

  return (
    <input
      value={draft}
      onChange={(event) => setDraft(event.currentTarget.value)}
      maxLength={maxLength}
      onFocus={() => {
        focused.current = true
      }}
      onBlur={() => {
        focused.current = false
        onSave(draft)
      }}
      aria-label={ariaLabel}
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      spellCheck="false"
      autoCorrect="off"
      onPointerDown={(event) => event.stopPropagation()}
    />
  )
}

function DraftTextarea({
  ariaLabel,
  className,
  maxLength,
  placeholder,
  value,
  onSave,
}: {
  ariaLabel: string
  className?: string
  maxLength?: number
  placeholder?: string
  value: string
  onSave: (value: string) => void
}) {
  const [draft, setDraft] = useState(value)
  const focused = useRef(false)

  useEffect(() => {
    if (!focused.current) {
      setDraft(value)
    }
  }, [value])

  useEffect(() => {
    if (draft === value) {
      return
    }

    const timer = window.setTimeout(() => onSave(draft), 250)
    return () => window.clearTimeout(timer)
  }, [draft, onSave, value])

  return (
    <textarea
      className={className}
      value={draft}
      onChange={(event) => setDraft(event.currentTarget.value)}
      maxLength={maxLength}
      onFocus={() => {
        focused.current = true
      }}
      onBlur={() => {
        focused.current = false
        onSave(draft)
      }}
      aria-label={ariaLabel}
      placeholder={placeholder}
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      spellCheck="false"
      autoCorrect="off"
    />
  )
}

function App() {
  const [text, setText] = useState('')
  const [todoOpen, setTodoOpen] = useState(false)
  const [trashOpen, setTrashOpen] = useState(false)
  const [browserOpen, setBrowserOpen] = useState(false)
  const [stackDocOpen, setStackDocOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [spotlightText, setSpotlightText] = useState('')
  const [spotlightError, setSpotlightError] = useState('')
  const [spotlightLoading, setSpotlightLoading] = useState(false)
  const [askPanelOffset, setAskPanelOffset] = useState<WindowPosition>({ x: 0, y: 0 })
  const [askPanelSize, setAskPanelSize] = useState(getInitialAskPanelSize)
  const [askPanelExpanded, setAskPanelExpanded] = useState(false)
  const [askPanelOpen, setAskPanelOpen] = useState(true)
  const [askFinderThreadId, setAskFinderThreadId] = useState<string | null>(null)
  const [browserUrl, setBrowserUrl] = useState('https://docs.convex.dev/')
  const [browserAddress, setBrowserAddress] = useState('https://docs.convex.dev/')
  const [now, setNow] = useState(new Date())
  const [windowPositions, setWindowPositions] = useState(getInitialPositions)
  const [windowSizes, setWindowSizes] = useState(getInitialSizes)
  const [desktopIconPositions, setDesktopIconPositions] = useState(getInitialDesktopIconPositions)
  const [stickyPositions, setStickyPositions] = useState<Record<string, WindowPosition>>({})
  const [editorPositions, setEditorPositions] = useState<Record<string, WindowPosition>>({})
  const [editorSizes, setEditorSizes] = useState<Record<string, WindowSize>>({})
  const [stackDocPosition, setStackDocPosition] = useState<WindowPosition>({ x: 188, y: 116 })
  const [stackDocSize, setStackDocSize] = useState<WindowSize>({ width: 620, height: 460 })
  const [openStickyIds, setOpenStickyIds] = useState<Record<string, boolean>>({})
  const [openEditorIds, setOpenEditorIds] = useState<Record<string, boolean>>({})
  const [windowStack, setWindowStack] = useState<WindowStack>({
    todos: 2,
    trash: 3,
    browser: 4,
  })
  const [floatingStack, setFloatingStack] = useState<Record<string, number>>({})
  const [userName] = useState(() => `Visitor ${Math.floor(Math.random() * 900 + 100)}`)
  const [askFinderClientKey] = useState(getAskFinderClientKey)
  const floatingDragMoved = useRef(false)
  const desktopIconDragMoved = useRef(false)
  const viewportSize = useRef<ViewportSize>({
    width: typeof window === 'undefined' ? 1280 : window.innerWidth,
    height: typeof window === 'undefined' ? 720 : window.innerHeight,
  })
  const todos = useQuery(api.todos.list)
  const trash = useQuery(api.todos.listTrash)
  const stickyNotes = useQuery(api.stickyNotes.list)
  const trashedStickyNotes = useQuery(api.stickyNotes.listTrash)
  const textEditors = useQuery(api.textEditors.list)
  const trashedTextEditors = useQuery(api.textEditors.listTrash)
  const searchResults = useQuery(
    api.search.find,
    searchText.trim() ? { query: searchText.trim() } : 'skip',
  )
  const askFinderMessages = useUIMessages(
    api.askAi.listMessages,
    askFinderThreadId ? { threadId: askFinderThreadId } : 'skip',
    { initialNumItems: 16, stream: true },
  )
  const createTodo = useMutation(api.todos.create)
  const toggleTodo = useMutation(api.todos.toggle)
  const removeTodo = useMutation(api.todos.remove)
  const restoreTodo = useMutation(api.todos.restore)
  const emptyTrash = useMutation(api.todos.emptyTrash)
  const createStickyNote = useMutation(api.stickyNotes.create)
  const updateStickyNote = useMutation(api.stickyNotes.update)
  const removeStickyNote = useMutation(api.stickyNotes.remove)
  const restoreStickyNote = useMutation(api.stickyNotes.restore)
  const emptyStickyTrash = useMutation(api.stickyNotes.emptyTrash)
  const createTextEditor = useMutation(api.textEditors.create)
  const updateTextEditor = useMutation(api.textEditors.update)
  const removeTextEditor = useMutation(api.textEditors.remove)
  const restoreTextEditor = useMutation(api.textEditors.restore)
  const emptyTextEditorTrash = useMutation(api.textEditors.emptyTrash)
  const sendAskFinderMessage = useMutation(api.askAi.sendMessage)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAskPanelOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      const previous = viewportSize.current
      const next = { width: window.innerWidth, height: window.innerHeight }
      const deltaX = next.width - previous.width
      const desktopIconSize = next.width <= 720 ? { width: 90, height: 76 } : { width: 132, height: 86 }
      const crossedMobileBreakpoint = previous.width <= 720 !== next.width <= 720

      setDesktopIconPositions((current) => {
        if (crossedMobileBreakpoint) {
          return getInitialDesktopIconPositions()
        }

        const entries = Object.entries(current).map(([key, position]) => {
          const tracksRightSide = position.x > previous.width / 2
          const shifted = {
            x: tracksRightSide ? position.x + deltaX : position.x,
            y: position.y,
          }
          return [key, clampPositionToViewport(shifted, desktopIconSize)] as const
        })

        return Object.fromEntries(entries) as DesktopIconPositions
      })

      setWindowPositions((current) => ({
        todos: clampPositionToViewport(current.todos, windowSizes.todos),
        trash: clampPositionToViewport(current.trash, windowSizes.trash),
        browser: clampPositionToViewport(current.browser, windowSizes.browser),
      }))

      setStickyPositions((current) =>
        Object.fromEntries(
          Object.entries(current).map(([key, position]) => [
            key,
            clampPositionToViewport(position, { width: 260, height: 210 }),
          ]),
        ),
      )

      setEditorPositions((current) =>
        Object.fromEntries(
          Object.entries(current).map(([key, position]) => [
            key,
            clampPositionToViewport(position, editorSizes[key] ?? { width: 560, height: 390 }),
          ]),
        ),
      )

      setStackDocPosition((current) => clampPositionToViewport(current, stackDocSize))

      setAskPanelSize((current) => clampAskPanelSize(current.width, current.height))
      setAskPanelOffset((current) => clampAskPanelOffset(current, askPanelSize))

      viewportSize.current = next
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [askPanelSize, editorSizes, stackDocSize, windowSizes])

  const completedCount = useMemo(
    () => todos?.filter((todo) => todo.completed).length ?? 0,
    [todos],
  )

  const askFinderChatMessages = useMemo(
    () =>
      [...askFinderMessages.results]
        .filter((message) => message.role === 'user' || message.role === 'assistant')
        .sort((first, second) => first.order - second.order || first.stepOrder - second.stepOrder),
    [askFinderMessages.results],
  )

  const askFinderChatThreads = useMemo(() => {
    const threads: Array<{ order: number; messages: typeof askFinderChatMessages }> = []

    for (const message of askFinderChatMessages) {
      let thread = threads.find((item) => item.order === message.order)

      if (!thread) {
        thread = { order: message.order, messages: [] }
        threads.push(thread)
      }

      thread.messages.push(message)
    }

    return threads
  }, [askFinderChatMessages])

  const askFinderChatLinks = useMemo(() => {
    const generatedLinks = extractBrowserLinks(
      askFinderChatMessages
        .filter((message) => message.role === 'assistant')
        .map((message) => message.text)
        .join(' '),
    )

    if (spotlightLoading) {
      return []
    }

    return generatedLinks.length > 0 ? generatedLinks : askFinderLinks
  }, [askFinderChatMessages, spotlightLoading])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextText = text.trim()

    if (!nextText) {
      return
    }

    await createTodo({ text: nextText })
    setText('')
  }

  const handleSpotlightSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const prompt = spotlightText.trim()

    if (!prompt || spotlightLoading) {
      return
    }

    setSpotlightLoading(true)
    setSpotlightError('')
    setAskPanelOpen(true)

    try {
      const response = await sendAskFinderMessage({
        threadId: askFinderThreadId ?? undefined,
        prompt,
        clientKey: askFinderClientKey,
      })
      setAskFinderThreadId(response.threadId)
      setSpotlightText('')
    } catch (error) {
      setSpotlightError(getClientErrorMessage(error, 'Ask Finder could not reach the Convex Agent.'))
    } finally {
      setSpotlightLoading(false)
    }
  }

  const handleAskPanelExpand = () => {
    if (askPanelExpanded) {
      setAskPanelSize(getInitialAskPanelSize())
      setAskPanelOffset({ x: 0, y: 0 })
      setAskPanelExpanded(false)
      return
    }

    setAskPanelSize(
      clampAskPanelSize(
        Math.min(900, window.innerWidth - 28),
        Math.min(520, window.innerHeight - 112),
      ),
    )
    setAskPanelOffset({ x: 0, y: 0 })
    setAskPanelExpanded(true)
  }

  const handleClearAskFinderChat = () => {
    if (spotlightLoading) {
      return
    }

    setAskFinderThreadId(null)
    setSpotlightText('')
    setSpotlightError('')
    setAskPanelOpen(false)
  }

  const startAskPanelMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) {
      return
    }

    event.preventDefault()
    const startX = event.clientX
    const startY = event.clientY
    const origin = askPanelOffset

    const handlePointerMove = (moveEvent: PointerEvent) => {
      setAskPanelOffset(
        clampAskPanelOffset(
          {
            x: origin.x + moveEvent.clientX - startX,
            y: origin.y + moveEvent.clientY - startY,
          },
          askPanelSize,
        ),
      )
    }

    const handlePointerUp = () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerup', handlePointerUp)
    }

    document.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerup', handlePointerUp)
  }

  const startAskPanelResize = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) {
      return
    }

    event.preventDefault()
    event.stopPropagation()
    setAskPanelExpanded(false)

    const startX = event.clientX
    const startY = event.clientY
    const origin = askPanelSize

    const handlePointerMove = (moveEvent: PointerEvent) => {
      setAskPanelSize(
        clampAskPanelSize(
          origin.width + moveEvent.clientX - startX,
          origin.height + moveEvent.clientY - startY,
        ),
      )
    }

    const handlePointerUp = () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerup', handlePointerUp)
    }

    document.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerup', handlePointerUp)
  }

  const openBrowser = (url = browserUrl) => {
    const nextUrl = normalizeBrowserUrl(url)
    setBrowserUrl(nextUrl)
    setBrowserAddress(nextUrl)
    setBrowserOpen(true)
    bringWindowToFront('browser')
  }

  const handleBrowserSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    openBrowser(browserAddress)
  }

  const handleToggle = async (id: Id<'todos'>) => {
    await toggleTodo({ id })
  }

  const handleRemove = async (id: Id<'todos'>) => {
    await removeTodo({ id })
  }

  const handleRestore = async (id: Id<'todos'>) => {
    await restoreTodo({ id })
  }

  const handleEmptyTrash = async () => {
    await Promise.all([emptyTrash({}), emptyStickyTrash({}), emptyTextEditorTrash({})])
  }

  const handleCreateStickyNote = async (color: StickyColor) => {
    const id = await createStickyNote({ color })
    setOpenStickyIds((current) => ({ ...current, [id]: true }))
  }

  const handleCreateTextEditor = async () => {
    const id = await createTextEditor({})
    setOpenEditorIds((current) => ({ ...current, [id]: true }))
  }

  const bringWindowToFront = (windowKey: WindowKey) => {
    setWindowStack((current) => {
      const nextZ = Math.max(...Object.values(current)) + 1
      return { ...current, [windowKey]: nextZ }
    })
  }

  const bringFloatingToFront = (key: string) => {
    setFloatingStack((current) => {
      const nextZ = Math.max(4, ...Object.values(current)) + 1
      return { ...current, [key]: nextZ }
    })
  }

  const openTrash = () => {
    setTrashOpen(true)
    bringWindowToFront('trash')
  }

  const openTodos = () => {
    setTodoOpen(true)
    bringWindowToFront('todos')
  }

  const closeTodos = () => {
    setTodoOpen(false)
  }

  const toggleTodos = () => {
    if (todoOpen) {
      closeTodos()
      return
    }

    openTodos()
  }

  const closeTrash = () => {
    setTrashOpen(false)
    bringWindowToFront('todos')
  }

  const closeBrowser = () => {
    setBrowserOpen(false)
  }

  const openStackDoc = () => {
    setStackDocOpen(true)
    bringFloatingToFront('stack-doc')
  }

  const closeStackDoc = () => {
    setStackDocOpen(false)
  }

  const startWindowDrag =
    (windowKey: WindowKey) => (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0) {
        return
      }

      const windowElement = event.currentTarget.closest('.window') as HTMLElement | null
      if (!windowElement) {
        return
      }

      bringWindowToFront(windowKey)

      const startX = event.clientX
      const startY = event.clientY
      const origin = windowPositions[windowKey]

      const handlePointerMove = (moveEvent: PointerEvent) => {
        const next = clampWindowPosition(
          origin.x + moveEvent.clientX - startX,
          origin.y + moveEvent.clientY - startY,
          windowElement,
        )
        setWindowPositions((current) => ({ ...current, [windowKey]: next }))
      }

      const handlePointerUp = () => {
        document.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('pointerup', handlePointerUp)
      }

      document.addEventListener('pointermove', handlePointerMove)
      document.addEventListener('pointerup', handlePointerUp)
    }

  const startWindowResize =
    (windowKey: WindowKey) => (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0) {
        return
      }

      event.preventDefault()
      event.stopPropagation()
      bringWindowToFront(windowKey)

      const startX = event.clientX
      const startY = event.clientY
      const origin = windowSizes[windowKey]
      const position = windowPositions[windowKey]

      const handlePointerMove = (moveEvent: PointerEvent) => {
        const next = clampWindowSize(
          windowKey,
          origin.width + moveEvent.clientX - startX,
          origin.height + moveEvent.clientY - startY,
          position,
        )
        setWindowSizes((current) => ({ ...current, [windowKey]: next }))
      }

      const handlePointerUp = () => {
        document.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('pointerup', handlePointerUp)
      }

      document.addEventListener('pointermove', handlePointerMove)
      document.addEventListener('pointerup', handlePointerUp)
    }

  const startDesktopIconDrag =
    (iconKey: DesktopIconKey) => (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0) {
        return
      }

      const iconElement = event.currentTarget as HTMLElement
      desktopIconDragMoved.current = false

      const startX = event.clientX
      const startY = event.clientY
      const origin = desktopIconPositions[iconKey]

      const handlePointerMove = (moveEvent: PointerEvent) => {
        if (Math.abs(moveEvent.clientX - startX) > 3 || Math.abs(moveEvent.clientY - startY) > 3) {
          desktopIconDragMoved.current = true
        }

        const next = clampDesktopIconPosition(
          origin.x + moveEvent.clientX - startX,
          origin.y + moveEvent.clientY - startY,
          iconElement,
        )
        setDesktopIconPositions((current) => ({ ...current, [iconKey]: next }))
      }

      const handlePointerUp = () => {
        document.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('pointerup', handlePointerUp)
      }

      document.addEventListener('pointermove', handlePointerMove)
      document.addEventListener('pointerup', handlePointerUp)
    }

  const startFloatingDrag =
    (
      key: string,
      origin: WindowPosition,
      setPosition: (position: WindowPosition) => void,
    ) =>
    (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0) {
        return
      }

      bringFloatingToFront(key)
      floatingDragMoved.current = false
      const element = event.currentTarget.closest('[data-floating-window]') as HTMLElement | null
      if (!element) {
        return
      }

      const startX = event.clientX
      const startY = event.clientY

      const handlePointerMove = (moveEvent: PointerEvent) => {
        if (Math.abs(moveEvent.clientX - startX) > 3 || Math.abs(moveEvent.clientY - startY) > 3) {
          floatingDragMoved.current = true
        }
        setPosition(
          clampWindowPosition(
            origin.x + moveEvent.clientX - startX,
            origin.y + moveEvent.clientY - startY,
            element,
          ),
        )
      }

      const handlePointerUp = () => {
        document.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('pointerup', handlePointerUp)
      }

      document.addEventListener('pointermove', handlePointerMove)
      document.addEventListener('pointerup', handlePointerUp)
    }

  const startEditorResize =
    (editorId: string) => (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0) {
        return
      }

      event.preventDefault()
      event.stopPropagation()
      bringFloatingToFront(`editor:${editorId}`)

      const startX = event.clientX
      const startY = event.clientY
      const origin = editorSizes[editorId] ?? { width: 560, height: 390 }
      const position = editorPositions[editorId] ?? { x: 160, y: 120 }

      const handlePointerMove = (moveEvent: PointerEvent) => {
        const maxWidth = Math.max(360, window.innerWidth - position.x - 8)
        const maxHeight = Math.max(320, window.innerHeight - position.y - 8)
        setEditorSizes((current) => ({
          ...current,
          [editorId]: {
            width: Math.min(Math.max(360, origin.width + moveEvent.clientX - startX), maxWidth),
            height: Math.min(Math.max(320, origin.height + moveEvent.clientY - startY), maxHeight),
          },
        }))
      }

      const handlePointerUp = () => {
        document.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('pointerup', handlePointerUp)
      }

      document.addEventListener('pointermove', handlePointerMove)
      document.addEventListener('pointerup', handlePointerUp)
    }

  const startStackDocResize = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) {
      return
    }

    event.preventDefault()
    event.stopPropagation()
    bringFloatingToFront('stack-doc')

    const startX = event.clientX
    const startY = event.clientY
    const origin = stackDocSize
    const position = stackDocPosition

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const maxWidth = Math.max(360, window.innerWidth - position.x - 8)
      const maxHeight = Math.max(320, window.innerHeight - position.y - 8)
      setStackDocSize({
        width: Math.min(Math.max(360, origin.width + moveEvent.clientX - startX), maxWidth),
        height: Math.min(Math.max(320, origin.height + moveEvent.clientY - startY), maxHeight),
      })
    }

    const handlePointerUp = () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerup', handlePointerUp)
    }

    document.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('pointerup', handlePointerUp)
  }

  const todoStatusText =
    todos === undefined
      ? 'Loading items'
      : `${todos.length} items, ${completedCount} complete`
  const trashStatusText =
    trash === undefined ? 'Loading items' : `${trash.length} todo files`
  const nextWipe = getNextHourlyWipe()
  const countdown = getCountdownText(nextWipe)
  const browserPreview = getBrowserPreview(browserUrl)
  const totalTrashItems =
    (trash?.length ?? 0) +
    (trashedStickyNotes?.length ?? 0) +
    (trashedTextEditors?.length ?? 0)

  return (
    <main className="desktop" aria-label="Mac OS 9 styled Convex todo app">
      <UpdateBanner
        getCurrentDeployment={api.staticHosting.getCurrentDeployment}
        message="New version available."
        buttonText="Refresh"
        className="update-banner"
      />
      <nav className="menu-bar" aria-label="Menu bar">
        <div className="apple-mark">
          <img src="/convex-symbol-color.svg" alt="Convex Finder" />
        </div>
        <button type="button" onClick={() => void handleCreateTextEditor()}>
          Note
        </button>
        <button type="button" onClick={() => void handleCreateStickyNote('yellow')}>
          Sticky
        </button>
        <button type="button" onClick={openTodos}>
          Todo
        </button>
        <div className="menu-spacer" />
        <button
          className="menu-search-button"
          type="button"
          aria-label="Search"
          aria-expanded={searchOpen}
          onClick={() => setSearchOpen((current) => !current)}
        >
          <span className="search-menu-icon" aria-hidden="true" />
        </button>
        <a href="https://docs.convex.dev/" target="_blank" rel="noreferrer">
          Help
        </a>
      </nav>

      {searchOpen && (
        <section className="search-panel" aria-label="Convex search">
          <label htmlFor="desktop-search">Convex Search</label>
          <div className="search-input-row">
            <span className="search-field-icon" aria-hidden="true" />
            <input
              id="desktop-search"
              value={searchText}
              onChange={(event) => setSearchText(event.currentTarget.value)}
              maxLength={SEARCH_QUERY_MAX_LENGTH}
              placeholder="Search todos, notes, docs"
              autoFocus
            />
          </div>
          <div className="search-results" aria-live="polite">
            {!searchText.trim() ? (
              <p>Type to search the Convex database.</p>
            ) : searchResults === undefined ? (
              <p>Searching Convex...</p>
            ) : searchResults.length === 0 ? (
              <p>No matching files.</p>
            ) : (
              searchResults.map((result) => (
                <article className="search-result" key={`${result.kind}:${result.id}`}>
                  <span className={`search-result-icon ${result.kind}`} aria-hidden="true" />
                  <div>
                    <strong>{result.title}</strong>
                    <small>{result.preview}</small>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      )}

      <section className="spotlight-ask" aria-label="Spotlight Ask AI">
        <form className="spotlight-ask-box" onSubmit={handleSpotlightSubmit}>
          <label htmlFor="spotlight-ai">Spotlight Ask AI</label>
          <div className="spotlight-row">
            <div className="spotlight-input-shell">
              <span className="spotlight-orb" aria-hidden="true" />
              <input
                id="spotlight-ai"
                value={spotlightText}
                onChange={(event) => {
                  setSpotlightText(event.currentTarget.value)
                  setSpotlightError('')
                }}
                maxLength={ASK_FINDER_PROMPT_MAX_LENGTH}
                placeholder="Ask this Finder"
              />
            </div>
            <div className="spotlight-actions" aria-label="Ask AI shortcuts">
              <button
                className="spotlight-action apps"
                type="button"
                aria-label="Ask about apps"
                data-tooltip="What can I do?"
                onClick={() => {
                  setSpotlightText('What can I do in this app?')
                  setSpotlightError('')
                }}
              >
                <span aria-hidden="true" />
              </button>
              <button
                className="spotlight-action folder"
                type="button"
                aria-label="Ask about todos"
                data-tooltip="Summarize todos"
                onClick={() => {
                  setSpotlightText('Summarize my todos')
                  setSpotlightError('')
                }}
              >
                <span aria-hidden="true" />
              </button>
              <button
                className="spotlight-action layers"
                type="button"
                aria-label="Ask about notes and docs"
                data-tooltip="Find notes"
                onClick={() => {
                  setSpotlightText('Find notes and docs')
                  setSpotlightError('')
                }}
              >
                <span aria-hidden="true" />
              </button>
              <button
                className="spotlight-action ask"
                type="submit"
                aria-label="Ask AI"
                data-tooltip="Ask Finder"
                disabled={spotlightLoading || !spotlightText.trim()}
              >
                <span aria-hidden="true" />
              </button>
            </div>
          </div>
          {askPanelOpen && (spotlightLoading || spotlightError || askFinderChatMessages.length > 0) && (
            <div
              className={`spotlight-response${askPanelExpanded ? ' expanded' : ''}`}
              aria-live="polite"
              style={{
                width: askPanelSize.width,
                height: askPanelSize.height,
                transform: `translate(${askPanelOffset.x}px, ${askPanelOffset.y}px)`,
              }}
            >
              <header className="spotlight-response-title" onPointerDown={startAskPanelMove}>
                <button
                  className="spotlight-close-button"
                  type="button"
                  aria-label="Close Ask Finder chat"
                  title="Close Ask Finder chat"
                  onClick={() => setAskPanelOpen(false)}
                  onPointerDown={(event) => event.stopPropagation()}
                />
                <span>Ask Finder Thread</span>
                <button
                  type="button"
                  onClick={handleClearAskFinderChat}
                  onPointerDown={(event) => event.stopPropagation()}
                  disabled={spotlightLoading}
                >
                  Clear Chat
                </button>
                <button
                  type="button"
                  onClick={handleAskPanelExpand}
                  onPointerDown={(event) => event.stopPropagation()}
                >
                  {askPanelExpanded ? 'Compact' : 'Expand'}
                </button>
              </header>
              <div className="spotlight-response-body">
                {askFinderChatThreads.length > 0 && (
                  <div className="spotlight-transcript">
                    {askFinderChatThreads.map((thread) => (
                      <section className="spotlight-thread" key={thread.order}>
 {thread.messages.map((msg) => (
                          <article className={`spotlight-message ${msg.role}`} key={msg.key}>
 <strong>{msg.role === 'user' ? 'You' : 'Ask Finder'}</strong>
 <p>{msg.text || (msg.status === 'streaming' ? 'Thinking...' : '')}</p>
                          </article>
 ))}
                      </section>
                    ))}
                  </div>
                )}
                {spotlightLoading && askFinderChatMessages.length === 0 && (
                  <p className="spotlight-status">Asking Convex Agent...</p>
                )}
                {spotlightError && <p className="spotlight-error">{spotlightError}</p>}
              </div>
              {!spotlightLoading && askFinderChatLinks.length > 0 && (
                <div className="spotlight-links" aria-label="Ask Finder links">
                  {askFinderChatLinks.map((link) => (
                    <button type="button" key={link.url} onClick={() => openBrowser(link.url)}>
                      {link.label}
                    </button>
                  ))}
                </div>
              )}
              <div
                className="spotlight-resize-corner"
                aria-hidden="true"
                onPointerDown={startAskPanelResize}
              />
            </div>
          )}
        </form>
      </section>

      <section className="desktop-icons" aria-label="Desktop icons">
        <button
          className="desktop-icon folder-launch-icon"
          type="button"
          style={{
            left: desktopIconPositions.folder.x,
            top: desktopIconPositions.folder.y,
          }}
          onClick={() => {
            if (!desktopIconDragMoved.current) {
              toggleTodos()
            }
          }}
          onPointerDown={startDesktopIconDrag('folder')}
        >
          <span className="folder-desktop-shape" aria-hidden="true" />
          <span>Todo Folder</span>
        </button>
        <button
          className="desktop-icon convex-link-icon"
          type="button"
          style={{
            left: desktopIconPositions.convex.x,
            top: desktopIconPositions.convex.y,
          }}
          onClick={() => {
            if (!desktopIconDragMoved.current) {
              openBrowser('https://www.convex.dev/')
            }
          }}
          onPointerDown={startDesktopIconDrag('convex')}
        >
          <span className="disk-shape convex-disk-shape" aria-hidden="true" />
          <span>convex.dev</span>
        </button>
        <button
          className="desktop-icon trash-icon"
          type="button"
          style={{
            left: desktopIconPositions.trash.x,
            top: desktopIconPositions.trash.y,
          }}
          onClick={() => {
            if (!desktopIconDragMoved.current) {
              openTrash()
            }
          }}
          onPointerDown={startDesktopIconDrag('trash')}
        >
          <span className="trash-shape" aria-hidden="true" />
          <span>{totalTrashItems > 0 ? `Trash (${totalTrashItems})` : 'Trash'}</span>
        </button>
        <button
          className="desktop-icon note-launch-icon"
          type="button"
          style={{
            left: desktopIconPositions.note.x,
            top: desktopIconPositions.note.y,
          }}
          onClick={() => {
            if (!desktopIconDragMoved.current) {
              handleCreateStickyNote('yellow')
            }
          }}
          onPointerDown={startDesktopIconDrag('note')}
        >
          <span className="note-icon-shape" aria-hidden="true" />
          <span>New Sticky</span>
        </button>
        <button
          className="desktop-icon editor-launch-icon"
          type="button"
          style={{
            left: desktopIconPositions.editor.x,
            top: desktopIconPositions.editor.y,
          }}
          onClick={() => {
            if (!desktopIconDragMoved.current) {
              handleCreateTextEditor()
            }
          }}
          onPointerDown={startDesktopIconDrag('editor')}
        >
          <span className="editor-icon-shape" aria-hidden="true" />
          <span>New Editor</span>
        </button>
        <button
          className="desktop-icon stack-doc-launch-icon"
          type="button"
          style={{
            left: desktopIconPositions.stack.x,
            top: desktopIconPositions.stack.y,
          }}
          onClick={() => {
            if (!desktopIconDragMoved.current) {
              openStackDoc()
            }
          }}
          onPointerDown={startDesktopIconDrag('stack')}
        >
          <span className="stack-doc-icon-shape" aria-hidden="true" />
          <span>Stack</span>
        </button>
        <button
          className="desktop-icon browser-launch-icon"
          type="button"
          style={{
            left: desktopIconPositions.browser.x,
            top: desktopIconPositions.browser.y,
          }}
          onClick={() => {
            if (!desktopIconDragMoved.current) {
              openBrowser()
            }
          }}
          onPointerDown={startDesktopIconDrag('browser')}
        >
          <span className="browser-icon-shape" aria-hidden="true" />
          <span>Browser</span>
        </button>
      </section>

      <section className="clock-widget" aria-label="Hourly wipe countdown">
        <div className="clock-case">
          <div className="clock-face" aria-hidden="true">
            <span className="clock-tick tick-12">12</span>
            <span className="clock-tick tick-3">3</span>
            <span className="clock-tick tick-6">6</span>
            <span className="clock-tick tick-9">9</span>
            <span className="clock-hour" />
            <span className="clock-minute" />
          </div>
          <span className="clock-brand">Convex Reset</span>
        </div>
          <div className="clock-copy">
            <strong>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</strong>
            <span>Demo resets in {countdown}</span>
            <small>All files wipe clean at the next hour.</small>
          </div>
      </section>

      <section className="built-with-links" aria-label="Built with">
        <a href="https://www.convex.dev/" target="_blank" rel="noreferrer">
          <span className="disk-shape convex-disk-shape" aria-hidden="true" />
          <span>Built with Convex</span>
        </a>
        <a href="https://openai.com/codex/" target="_blank" rel="noreferrer">
          <span className="codex-badge-icon" aria-hidden="true" />
          <span>Built with Codex</span>
        </a>
      </section>

      {todoOpen && (
        <section
          className="window todo-window"
          aria-labelledby="todo-window-title"
          style={{
            left: windowPositions.todos.x,
            top: windowPositions.todos.y,
            width: windowSizes.todos.width,
            height: windowSizes.todos.height,
            zIndex: windowStack.todos,
          }}
          onPointerDown={() => bringWindowToFront('todos')}
        >
        <header className="title-bar" onPointerDown={startWindowDrag('todos')}>
          <button
            className="window-control"
            type="button"
            aria-label="Close Todo Folder"
            onClick={closeTodos}
            onPointerDown={(event) => {
              event.stopPropagation()
              closeTodos()
            }}
          />
          <div className="title-stripes" aria-hidden="true" />
          <h1 id="todo-window-title">
            <span className="folder-icon" aria-hidden="true" />
            Todo Folder
          </h1>
          <div className="title-stripes" aria-hidden="true" />
          <button
            className="window-control zoom"
            type="button"
            aria-label="Zoom"
            onPointerDown={(event) => event.stopPropagation()}
          />
        </header>

        <div className="status-bar">{todoStatusText}</div>

        <div className="content">
          <form className="new-todo" onSubmit={handleSubmit}>
            <label htmlFor="todo-text">New todo</label>
            <div>
              <input
                id="todo-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                maxLength={TODO_TEXT_MAX_LENGTH}
                placeholder="Type a task"
              />
              <button type="submit">Add</button>
            </div>
          </form>

          <div className="todo-grid" aria-live="polite">
            {todos === undefined ? (
              <p className="system-message">Contacting Convex database...</p>
            ) : todos.length === 0 ? (
              <p className="system-message">Drop your first todo into this folder.</p>
            ) : (
              todos.map((todo) => (
                <article
                  className={`todo-file${todo.completed ? ' complete' : ''}`}
                  key={todo._id}
                >
                  <button
                    className="file-face"
                    type="button"
                    onClick={() => handleToggle(todo._id)}
                    aria-pressed={todo.completed}
                  >
                    <span className="file-icon" aria-hidden="true" />
                    <span>{todo.text}</span>
                  </button>
                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => handleRemove(todo._id)}
                  >
                    Trash
                  </button>
                </article>
              ))
            )}
          </div>
        </div>

        <div
          className="resize-corner"
          aria-hidden="true"
          onPointerDown={startWindowResize('todos')}
        />
        </section>
      )}

      {trashOpen && (
        <section
          className="window trash-window"
          aria-labelledby="trash-window-title"
          style={{
            left: windowPositions.trash.x,
            top: windowPositions.trash.y,
            width: windowSizes.trash.width,
            height: windowSizes.trash.height,
            zIndex: windowStack.trash,
          }}
          onPointerDown={() => bringWindowToFront('trash')}
        >
          <header className="title-bar" onPointerDown={startWindowDrag('trash')}>
            <button
              className="window-control"
              type="button"
              aria-label="Close Trash"
              onClick={closeTrash}
              onPointerDown={(event) => event.stopPropagation()}
            />
            <div className="title-stripes" aria-hidden="true" />
            <h1 id="trash-window-title">
              <span className="folder-icon" aria-hidden="true" />
              Trash
            </h1>
            <div className="title-stripes" aria-hidden="true" />
            <button
              className="window-control zoom"
              type="button"
              aria-label="Zoom"
              onPointerDown={(event) => event.stopPropagation()}
            />
          </header>

        <div className="status-bar">
          {totalTrashItems} items in Trash
          <span className="status-detail">{trashStatusText}</span>
        </div>

          <div className="content">
            <div className="todo-grid" aria-live="polite">
              {trash === undefined || trashedStickyNotes === undefined || trashedTextEditors === undefined ? (
                <p className="system-message">Contacting Convex database...</p>
              ) : totalTrashItems === 0 ? (
                <p className="system-message">Trash is empty.</p>
              ) : (
                <>
                  {trash.map((todo) => (
                    <article
                      className={`todo-file${todo.completed ? ' complete' : ''}`}
                      key={todo._id}
                    >
                      <button
                        className="file-face"
                        type="button"
                        onClick={() => handleToggle(todo._id)}
                        aria-pressed={todo.completed}
                      >
                        <span className="file-icon" aria-hidden="true" />
                        <span>{todo.text}</span>
                      </button>
                      <button
                        className="delete-button"
                        type="button"
                        onClick={() => handleRestore(todo._id)}
                      >
                        Restore
                      </button>
                    </article>
                  ))}
                  {trashedStickyNotes.map((note) => (
                    <article className="todo-file" key={note._id}>
                      <button className="file-face" type="button">
                        <span className={`sticky-mini-icon ${note.color}`} aria-hidden="true" />
                        <span>{note.text || 'Sticky Note'}</span>
                      </button>
                      <button
                        className="delete-button"
                        type="button"
                        onClick={() => restoreStickyNote({ id: note._id })}
                      >
                        Restore
                      </button>
                    </article>
                  ))}
                  {trashedTextEditors.map((editor) => (
                    <article className="todo-file" key={editor._id}>
                      <button className="file-face" type="button">
                        <span className="editor-mini-icon" aria-hidden="true" />
                        <span>{editor.title}</span>
                      </button>
                      <button
                        className="delete-button"
                        type="button"
                        onClick={() => restoreTextEditor({ id: editor._id })}
                      >
                        Restore
                      </button>
                    </article>
                  ))}
                </>
              )}
            </div>

            {totalTrashItems > 0 && (
              <div className="trash-actions">
                <button type="button" onClick={handleEmptyTrash}>
                  Empty Trash
                </button>
              </div>
            )}
          </div>

          <div
            className="resize-corner"
            aria-hidden="true"
            onPointerDown={startWindowResize('trash')}
          />
        </section>
      )}

      {browserOpen && (
        <section
          className="browser-window"
          aria-labelledby="browser-window-title"
          style={{
            left: windowPositions.browser.x,
            top: windowPositions.browser.y,
            width: windowSizes.browser.width,
            height: windowSizes.browser.height,
            zIndex: windowStack.browser,
          }}
          onPointerDown={() => bringWindowToFront('browser')}
        >
          <header className="browser-title-bar" onPointerDown={startWindowDrag('browser')}>
            <div className="aqua-controls">
              <button
                className="aqua-control close"
                type="button"
                aria-label="Close browser"
                onClick={closeBrowser}
                onPointerDown={(event) => event.stopPropagation()}
              />
              <span className="aqua-control minimize" aria-hidden="true" />
              <span className="aqua-control zoom" aria-hidden="true" />
            </div>
            <h1 id="browser-window-title">
              <span className="browser-title-icon" aria-hidden="true" />
              Link Launcher
            </h1>
          </header>
          <form className="browser-toolbar" onSubmit={handleBrowserSubmit}>
            <button type="button" onClick={() => openBrowser('https://docs.convex.dev/')}>
              Home
            </button>
            <label htmlFor="browser-address">Address</label>
            <input
              id="browser-address"
              value={browserAddress}
              onChange={(event) => setBrowserAddress(event.currentTarget.value)}
            />
            <button type="submit">Go</button>
          </form>
          <div className="browser-frame-shell">
            <div className="browser-preview-card">
              <span className="browser-preview-icon" aria-hidden="true" />
              <div>
                <strong>{browserPreview.host}</strong>
                <span>{browserPreview.label}</span>
                <small>{browserPreview.isValid ? browserPreview.origin : 'Edit the address and press Go.'}</small>
              </div>
            </div>
            <div className="browser-launch-actions">
              <p>This window previews links. Modern sites often block embedded browsing.</p>
              <a href={browserUrl} target="_blank" rel="noreferrer">
                Open in New Tab
              </a>
            </div>
          </div>
          <div
            className="resize-corner browser-resize-corner"
            aria-hidden="true"
            onPointerDown={startWindowResize('browser')}
          />
        </section>
      )}

      {stackDocOpen && (
        <section
          className="editor-window stack-doc-window"
          data-floating-window
          aria-labelledby="stack-doc-title"
          style={{
            left: stackDocPosition.x,
            top: stackDocPosition.y,
            width: stackDocSize.width,
            height: stackDocSize.height,
            zIndex: floatingStack['stack-doc'] ?? 5,
          }}
          onPointerDown={() => bringFloatingToFront('stack-doc')}
        >
          <header
            className="title-bar editor-title stack-doc-title"
            onPointerDown={startFloatingDrag('stack-doc', stackDocPosition, setStackDocPosition)}
          >
            <button
              className="window-control"
              type="button"
              aria-label="Close Stack document"
              onClick={closeStackDoc}
              onPointerDown={(event) => event.stopPropagation()}
            />
            <div className="title-stripes" aria-hidden="true" />
            <h1 id="stack-doc-title">{STACK_DOC_TITLE}</h1>
            <div className="title-stripes" aria-hidden="true" />
            <button
              className="window-control zoom"
              type="button"
              aria-label="Zoom"
              onPointerDown={(event) => event.stopPropagation()}
            />
          </header>
          <div className="presence-strip read-only-strip">
            <span>Read only</span>
            <a href={STACK_DOC_REPO_URL} target="_blank" rel="noreferrer">
              waynesutton/finder9
            </a>
          </div>
          <div className="editor-toolbar stack-doc-toolbar">
            <span>React + Vite + Convex + Codex</span>
          </div>
          <article className="stack-doc-content" tabIndex={0}>
            {STACK_DOC_CONTENT.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </article>
          <div
            className="resize-corner"
            aria-hidden="true"
            onPointerDown={startStackDocResize}
          />
        </section>
      )}

      {stickyNotes?.map((note, index) => {
        const defaultPosition = { x: 72 + index * 28, y: 94 + index * 26 }
        const notePosition = stickyPositions[note._id] ?? defaultPosition

        return (openStickyIds[note._id] ?? true) ? (
          <section
            className={`sticky-note ${note.color}`}
            data-floating-window
            key={note._id}
            style={{
              left: notePosition.x,
              top: notePosition.y,
              zIndex: floatingStack[`sticky:${note._id}`] ?? 4,
            }}
            onPointerDown={() => bringFloatingToFront(`sticky:${note._id}`)}
          >
            <header
              className="sticky-title"
              onPointerDown={startFloatingDrag(
                `sticky:${note._id}`,
                notePosition,
                (position) =>
                  setStickyPositions((current) => ({ ...current, [note._id]: position })),
              )}
            >
              <button
                type="button"
                aria-label="Close sticky note"
                onClick={() =>
                  setOpenStickyIds((current) => ({ ...current, [note._id]: false }))
                }
                onPointerDown={(event) => event.stopPropagation()}
              />
              <span>Stickies</span>
              <button
                className="trash-note-button"
                type="button"
                onClick={() => removeStickyNote({ id: note._id })}
                onPointerDown={(event) => event.stopPropagation()}
              >
                Trash
              </button>
            </header>
            <div className="sticky-colors" aria-label="Sticky note colors">
              {(['yellow', 'blue', 'green'] as StickyColor[]).map((colorOption) => (
                <button
                  key={colorOption}
                  className={colorOption}
                  type="button"
                  aria-label={`Make note ${colorOption}`}
                  onClick={() => updateStickyNote({ id: note._id, color: colorOption })}
                />
              ))}
            </div>
            <DraftTextarea
              value={note.text}
              maxLength={STICKY_TEXT_MAX_LENGTH}
              onSave={(nextText) => void updateStickyNote({ id: note._id, text: nextText })}
              ariaLabel="Sticky note text"
              placeholder="Write a note..."
            />
          </section>
        ) : (
          <button
            className="closed-floating-icon"
            data-floating-window
            key={note._id}
            type="button"
            style={{
              left: notePosition.x,
              top: notePosition.y,
            }}
            onClick={() => {
              if (!floatingDragMoved.current) {
                setOpenStickyIds((current) => ({ ...current, [note._id]: true }))
              }
            }}
            onPointerDown={startFloatingDrag(
              `sticky:${note._id}`,
              notePosition,
              (position) =>
                setStickyPositions((current) => ({ ...current, [note._id]: position })),
            )}
          >
            <span className={`sticky-mini-icon ${note.color}`} aria-hidden="true" />
            <span>{note.text || 'Sticky Note'}</span>
          </button>
        )
      })}

      {textEditors?.map((editor, index) => {
        const defaultPosition = { x: 168 + index * 32, y: 132 + index * 28 }
        const editorPosition = editorPositions[editor._id] ?? defaultPosition
        const editorSize = editorSizes[editor._id] ?? { width: 560, height: 390 }

        return (openEditorIds[editor._id] ?? true) ? (
          <section
            className="editor-window"
            data-floating-window
            key={editor._id}
            style={{
              left: editorPosition.x,
              top: editorPosition.y,
              width: editorSize.width,
              height: editorSize.height,
              zIndex: floatingStack[`editor:${editor._id}`] ?? 5,
            }}
            onPointerDown={() => bringFloatingToFront(`editor:${editor._id}`)}
          >
            <header
              className="title-bar editor-title"
              onPointerDown={startFloatingDrag(
                `editor:${editor._id}`,
                editorPosition,
                (position) =>
                  setEditorPositions((current) => ({ ...current, [editor._id]: position })),
              )}
            >
              <button
                className="window-control"
                type="button"
                aria-label="Close text editor"
                onClick={() =>
                  setOpenEditorIds((current) => ({ ...current, [editor._id]: false }))
                }
                onPointerDown={(event) => event.stopPropagation()}
              />
              <div className="title-stripes" aria-hidden="true" />
              <DraftInput
                value={editor.title}
                maxLength={EDITOR_TITLE_MAX_LENGTH}
                ariaLabel="Text editor title"
                onSave={(nextTitle) => void updateTextEditor({ id: editor._id, title: nextTitle })}
              />
              <div className="title-stripes" aria-hidden="true" />
              <button
                className="window-control zoom"
                type="button"
                aria-label="Zoom"
                onPointerDown={(event) => event.stopPropagation()}
              />
            </header>
            <EditorPresence editorId={editor._id} userName={userName} />
            <div className="editor-toolbar">
              <button type="button" onClick={() => removeTextEditor({ id: editor._id })}>
                Move to Trash
              </button>
              <span>Shared document</span>
            </div>
            <DraftTextarea
              value={editor.content}
              maxLength={EDITOR_CONTENT_MAX_LENGTH}
              ariaLabel={`${editor.title} contents`}
              onSave={(nextContent) =>
                void updateTextEditor({ id: editor._id, content: nextContent })
              }
            />
            <div
              className="resize-corner"
              aria-hidden="true"
              onPointerDown={startEditorResize(editor._id)}
            />
          </section>
        ) : (
          <button
            className="closed-floating-icon editor-closed"
            data-floating-window
            key={editor._id}
            type="button"
            style={{
              left: editorPosition.x,
              top: editorPosition.y,
            }}
            onClick={() => {
              if (!floatingDragMoved.current) {
                setOpenEditorIds((current) => ({ ...current, [editor._id]: true }))
              }
            }}
            onPointerDown={startFloatingDrag(
              `editor:${editor._id}`,
              editorPosition,
              (position) =>
                setEditorPositions((current) => ({ ...current, [editor._id]: position })),
            )}
          >
            <span className="editor-mini-icon" aria-hidden="true" />
            <span>{editor.title}</span>
          </button>
        )
      })}
    </main>
  )
}

export default App
