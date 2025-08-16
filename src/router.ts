// router.ts
import { Handler, Method, Params } from "./types";

interface Route {
  method: Method;
  path: string; // original pattern, e.g. "/user/:id/test"
  regex: RegExp; // compiled matcher
  keys: string[]; // ["id"]
  handler: Handler;
}

export class Router {
  private routes: Route[] = [];

  add(method: Method, path: string, handler: Handler) {
    console.log("[Router] Add");
    const pattern = normalizePath(path);
    const { regex, keys } = compilePath(pattern);
    this.routes.push({ method, path: pattern, regex, keys, handler });
  }

  match(method: Method, url: URL): { handler: Handler; params: Params } | null {
    console.log("[Router] match");
    const pathname = normalizePath(url.pathname);

    for (const route of this.routes) {
      if (route.method !== method) continue;

      const m = route.regex.exec(pathname);
      if (!m) continue;

      const params: Params = {};
      for (let i = 1; i < m.length; i++) {
        const key = route.keys[i - 1];
        if (key) params[key] = decodeURIComponent(m[i] ?? "");
      }
      return { handler: route.handler, params };
    }
    return null;
  }
}

function normalizePath(path: string): string {
  // collapse multiple slashes, remove trailing slash (except keep "/" as root)
  path = path.replace(/\/{2,}/g, "/");
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}

// Supports:
// - static segments: /users
// - params: /user/:id/test
// - wildcard (splat): /files/* (captures rest into param named "*")
function compilePath(pattern: string): { regex: RegExp; keys: string[] } {
  const keys: string[] = [];
  const src = pattern
    .split("/")
    .map((seg) => {
      if (seg === "") return "";
      if (seg === "*") {
        // splat
        keys.push("*");
        return "(.*)";
      }
      if (seg.startsWith(":")) {
        // named param
        keys.push(seg.slice(1));
        return "([^/]+)";
      }
      // escape regex specials in literal segments
      return seg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    })
    .join("/");

  // ^...$ ensures full-path match
  return { regex: new RegExp(`^${src}$`), keys };
}
