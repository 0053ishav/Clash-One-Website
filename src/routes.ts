export const APP_BASE_PATH = "/apps/clash-one";

export function appPath(path = ""): string {
  const normalizedPath = path.replace(/^\\/+|\\/+$/g, "");
  return normalizedPath ? `${APP_BASE_PATH}/${normalizedPath}` : `${APP_BASE_PATH}/`;
}

export const APP_ROUTES = {
  home: appPath(),
  features: appPath("features"),
  about: appPath("about"),
  guides: appPath("guides"),
  privacy: appPath("privacy-policy"),
  terms: appPath("terms-of-service"),
  deleteAccount: appPath("delete-account"),
  faq: appPath("faq"),
  support: appPath("support"),
} as const;
