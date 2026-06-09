import { App } from "./core/app";
import { Controller, Get } from "./core/decorators";
import type { Request } from "./core/request";
import type { Response } from "./core/response";

const app = new App();

@Controller("/user")
class User {
  @Get()
  getAll() {
    return JSON.stringify({
      "id": 1,
      "name": "jhon"
    });
  }
}

app.use(User);

app.get("/user2", (req: Request, res: Response) => {
  res.send("Asi tambien se puede hacer la api!")
})

app.listen(3000, "localhost", () => {
  console.log(":p");
});