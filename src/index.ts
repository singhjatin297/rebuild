import express, { type Express, type Request, type Response } from "express";
import { registerUser } from "./register.ts";

const app: Express = express();

app.use(express.json());

app.post("/register", registerUser);

app.get("/health", (req: Request, res: Response) => {
  res.send({ status: "Ok" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
