import { createServer, IncomingMessage, ServerResponse } from "http";
import type { Route } from "../interface/route";
import { Response } from "./response";
import { Router } from "./router";
import { Request } from "./request";
import { Metadata } from "./metadata";
import { Method } from "../enum/method";

export class App {
  public router: Router = new Router();

  public get(path: string, handler: Function) {
    this.router.get(path, handler);
  }

  public put(path: string, handler: Function) {
    this.router.put(path, handler);
  }

  public use(controller: Function) {
    const urlBase: string = Metadata.get(controller.prototype["constructor"])?.path ?? "";

    Object.getOwnPropertyNames(controller.prototype)
    .filter(m => m !== "constructor")
    .forEach((f: string) => {
      const functionController: Function = controller.prototype[f];
      const route: Route | undefined = Metadata.get(functionController);

      if (route && route.method === Method.GET) {        
        this.get(urlBase + route.path, (req: Request, res: Response) => {
          res.send(functionController());
        });
      }
    });
  }

  public listen(
    port: number,
    hostname?: string,
    handler?: (() => void) | undefined,
  ) {
    const server = createServer(
      (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        const route: Route | undefined = this.router.routes.find(
          (r: Route) => req.method === r.method && req.url === r.path,
        );

        if (route?.handler) {
          route.handler(new Request(req), new Response(res));
        }
      },
    );

    server.listen(port, hostname, handler);
  }
}
