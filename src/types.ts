export type Method = "GET";
export type Handler = (req: Request) => Response | Promise<Response>;
