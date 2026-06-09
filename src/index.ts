import { App } from "./core/app";
import type { Request } from "./core/request";
import type { Response } from "./core/response";

const app = new App();
const PORT = 3000;

app.get("/", (req: Request, res: Response) => {
  res.html('<h1>Hola mundo!</h1>');
});

app.listen(PORT, "localhost", () =>
  console.log(`Servidor encendido http://localhost:${PORT}`),
);
