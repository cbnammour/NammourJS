import { bunAdapter } from "./adapters/bun";
import { AdapterOptions } from "./adapters/types";
import { Router } from "./router";
import { Handler, Method } from "./types";

export default class Nammour {
  private router: Router = new Router();

  public get(path: string, handler: Handler) {
    console.log("[Nammour] get");
    return this.add("GET", path, handler);
  }

  public listen(options: number) {
    console.log("[Nammour] listen");
    const opts: AdapterOptions =
      typeof options === "number" ? { port: options } : options;

    const adapter = bunAdapter();
    return adapter.listen(this.fetch, opts);
  }

  private add(method: Method, path: string, handler: Handler) {
    console.log("[Nammour] add");
    this.router.add(method, path, handler);
    return this;
  }

  private fetch = (req: Request): Response | Promise<Response> => {
    console.log("[Nammour] fetch");
    const url = new URL(req.url);
    const matched = this.router.match(req.method as Method, url);
    if (!matched) return new Response("Not Found\n", { status: 404 });
    return matched.handler(req, matched.params);
  };
}
