export const APP_BASE_PATH = "";

export function appPath(path = ""): string {
  const normalizedPath = path.replace(/^\/+|\/+$/g, "");
  return normalizedPath ? `/${normalizedPath}` : "/";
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
