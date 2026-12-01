interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const LEGACY_REDIRECTS = new Map<string, string>([
  ["/apps/clash-one/privacy", "/privacy-policy"],
  ["/apps/clash-one/privacy-policy", "/privacy-policy"],
  ["/apps/clash-one/terms", "/terms-of-service"],
  ["/apps/clash-one/terms-of-service", "/terms-of-service"],
  ["/apps/clash-one/delete-account", "/delete-account"],
]);

function redirectToCanonicalPath(request: Request, destination: string): Response {
  const source = new URL(request.url);
  const target = new URL(destination, source.origin);
  target.search = source.search;
  return Response.redirect(target.toString(), 308);
}

type WorkerHandler = {
  fetch(request: Request, env: Env): Promise<Response>;
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const destination = LEGACY_REDIRECTS.get(url.pathname);

    if (destination) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", {
          status: 405,
          headers: { Allow: "GET, HEAD" },
        });
      }

      return redirectToCanonicalPath(request, destination);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies WorkerHandler;
