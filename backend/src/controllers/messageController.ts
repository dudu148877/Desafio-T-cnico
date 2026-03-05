import { Request, Response } from "express";
import { getRepository } from "typeorm";
import { Message } from "../entities/Message";
import { agentService } from "../services/agentService";

export const getMessages = async (req: Request, res: Response) => {
  const repo = getRepository(Message);
  const messages = await repo.find({ order: { createdAt: "ASC" } });
  res.json(messages);
};


export const postMessage = async (req: Request, res: Response) => {
  const repo = getRepository(Message);
  const userMsg = repo.create({ sender: "user", content: req.body.content });
  await repo.save(userMsg);

  const { botReply, summary, department } = await agentService(userMsg.content);
  const botMsg = repo.create({
    sender: "bot",
    content: botReply,
    summary,
    department,
  });
  await repo.save(botMsg);

  res.json([userMsg, botMsg]);
};
