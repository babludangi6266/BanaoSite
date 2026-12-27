declare module "cloudflare:node" {
  export function httpServerHandler(server: unknown): {
    fetch(request: Request, env: Record<string, unknown>, ctx: unknown): Promise<Response>;
  };
}
