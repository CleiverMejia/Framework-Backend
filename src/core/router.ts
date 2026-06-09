import { Method } from "../enum/method";
import type { Route } from "../interface/route";

export class Router {
  public routes: Route[] = [];

  public get(path: string, handler: Function) {
    this.routes.push({
      method: Method.GET,
      path,
      handler,
    });
  }

  public put(path: string, handler: Function) {
    this.routes.push({
      method: Method.PUT,
      path,
      handler,
    });
  }

  public delete(path: string, handler: Function) {
    this.routes.push({
      method: Method.DELETE,
      path,
      handler,
    });
  }

  public post(path: string, handler: Function) {
    this.routes.push({
      method: Method.POST,
      path,
      handler,
    });
  }
}
