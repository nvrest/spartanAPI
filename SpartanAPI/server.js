import express from "express";
import cors from "cors";
import { connectDB } from "./db/connection.js";

const app = express();

app.use(express.json());
app.use(cors());

connectDB()

const PORT = 3000;

import userRouter from "./routes/users.js";
import newRouter from "./routes/news.js";

// let users = fs.readFileSync("./users.json",'utf8')
// let parsedUsers = JSON.parse(users)

app.use("/users", userRouter);
app.use("/news", newRouter);

app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
