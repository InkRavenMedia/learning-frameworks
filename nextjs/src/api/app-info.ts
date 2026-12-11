export const APP_INFO_PATH = "/api/app-info";

export const APP_MODE = {
  Demo: "demo",
  Live: "live",
} as const;

export type AppMode = (typeof APP_MODE)[keyof typeof APP_MODE];

export function isAppMode(value: unknown): value is AppMode {
  return value === APP_MODE.Demo || value === APP_MODE.Live;
}
