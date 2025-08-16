import chalk from "chalk";
import { NammourAdapter, FetchHandler, AdapterOptions } from "./types";

export const bunAdapter = (): NammourAdapter => ({
  listen(fetchHandler: FetchHandler, options: AdapterOptions) {
    console.log(
      chalk.green(
        `function name ${fetchHandler.name} \n ${fetchHandler.toString()}`
      )
    );
    console.log("[Bun adapter] listen");
    const server = Bun.serve({
      port: options.port,
      hostname: options.hostname,
      fetch: fetchHandler,
      error(err) {
        console.error(chalk.red("[Nammour:Bun] Uncaught error:"), err);
        return new Response("Internal Server Error", { status: 500 });
      },
    });

    const actualPort = server.port ?? options.port;
    const actualHost = server.hostname ?? options.hostname ?? "localhost";
    const url = `http://${actualHost}:${actualPort}`;

    return {
      stop: () => {
        void server.stop();
      },
      url,
      port: actualPort,
      hostname: server.hostname ?? options.hostname,
    };
  },
});
