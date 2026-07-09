/**
 * apiClient.ts
 * Re-exports axiosClient so existing imports of apiClient keep working.
 * All callers should migrate to importing from axiosClient directly.
 */
export { default } from "./axiosClient";