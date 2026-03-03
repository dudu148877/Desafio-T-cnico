import { ConnectionOptions } from "typeorm";
import { Message } from "./src/entities/Message";

const config: ConnectionOptions = {
  type: "sqlite",
  database: "database.sqlite",
  synchronize: true,
  logging: false,
  entities: [Message],
};

export default config;
 