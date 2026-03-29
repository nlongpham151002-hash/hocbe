import express, { Request, Response } from "express";

const app = express();
const port = 4000;

app.get("/", (req: Request, res: Response) => {
  res.send("Heello");
});

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
