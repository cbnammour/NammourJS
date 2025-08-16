export type Method = "GET";
export type Params = Record<string, string>;
export type Handler = (
  req: Request,
  params: Params
) => Response | Promise<Response>;
