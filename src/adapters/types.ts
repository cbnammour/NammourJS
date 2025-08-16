export interface AdapterOptions {
  port: number;
  hostname?: string;
  development?: boolean;
}

export type FetchHandler = (req: Request) => Response | Promise<Response>;

export interface NammourAdapter {
  listen(
    fetchHandler: FetchHandler,
    opts: AdapterOptions
  ): { stop: () => void; url: string; port: number; hostname?: string };
}
