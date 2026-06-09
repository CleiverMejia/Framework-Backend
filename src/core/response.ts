import type { ServerResponse } from "http";

export class Response {
  constructor(private res: ServerResponse) {}

  public json(data: unknown) {
    this.res.setHeader("Content-Type", "application/json");
    this.res.end(JSON.stringify(data));
  }

  public html(text: string) {
    this.res.setHeader("Content-Type", "text/html");
    this.res.end(text);
  }

  public send(text: string) {
    this.res.end(text.toString());
  }
}
