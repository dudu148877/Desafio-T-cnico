

import "reflect-metadata";
import { createConnection, getRepository } from "typeorm";
import { Message } from "./src/entities/Message";
import config from "./ormconfig";

async function cleanMessages() {
    
  const connection = await createConnection(config);
  const repo = getRepository(Message);
  await repo.clear();
  console.log("Todas as mensagens foram removidas com sucesso.");
  await connection.close();
}

cleanMessages().catch((err) => {
  console.error("Erro ao limpar mensagens:", err);
  process.exit(1);
});
