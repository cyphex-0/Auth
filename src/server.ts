import "dotenv/config";
import express, { type Application } from "express";
import userRouter from "./routes/userauth.routes";

const app: Application = express();
const PORT = process.env.PORT ?? 8000;
app.use(express.json());
app.use(express.text());

app.use("/", userRouter);

app.listen(PORT, () => console.log(`server is running at port : ${PORT}`));
