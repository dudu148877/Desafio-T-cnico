import "reflect-metadata";
import express from "express";
import cors from "cors";
import { createConnection } from "typeorm";
import { Message } from "./entities/Message";
import messageRouter from "./routes/messageRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/messages", messageRouter);

const PORT = process.env.PORT || 3001;

createConnection()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => console.error(error));
