import { components } from "./_generated/api";
import {
  exposeDeploymentQuery,
  exposeUploadApi,
} from "@convex-dev/static-hosting";

export const {
  generateUploadUrl,
  generateUploadUrls,
  recordAsset,
  recordAssets,
  gcOldAssets,
  listAssets,
} = exposeUploadApi(components.selfHosting);

export const { getCurrentDeployment } = exposeDeploymentQuery(
  components.selfHosting,
);
