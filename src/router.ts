import { Handler, Method } from "./types";

interface Route {
  method: Method;
  path: string;
  handler: Handler;
}

export class Router {
  private routes: Route[] = [];

  add(method: Method, path: string, handler: Handler) {
    console.log("[Router] Add");
    path = normalizePath(path);
    this.routes.push({
      method,
      path,
      handler,
    });
  }

  match(method: Method, url: URL): Handler | null {
    console.log("[Router] match");
    return (
      this.routes.find(
        (route) =>
          route.method === method && route.path === normalizePath(url.pathname)
      )?.handler || null
    );
  }
}

function normalizePath(path: string): string {
  if (path.endsWith("/")) {
    path = path.slice(0, -1);
  }
  return path;
}
