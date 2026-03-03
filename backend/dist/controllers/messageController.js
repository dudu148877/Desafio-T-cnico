"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postMessage = exports.getMessages = void 0;
const typeorm_1 = require("typeorm");
const Message_1 = require("../entities/Message");
const agentService_1 = require("../services/agentService");
const getMessages = async (req, res) => {
    const repo = (0, typeorm_1.getRepository)(Message_1.Message);
    const messages = await repo.find({ order: { createdAt: "ASC" } });
    res.json(messages);
};
exports.getMessages = getMessages;
const postMessage = async (req, res) => {
    const repo = (0, typeorm_1.getRepository)(Message_1.Message);
    const userMsg = repo.create({ sender: "user", content: req.body.content });
    await repo.save(userMsg);
    const { botReply, summary, department } = (0, agentService_1.agentService)(userMsg.content);
    const botMsg = repo.create({
        sender: "bot",
        content: botReply,
        summary,
        department,
    });
    await repo.save(botMsg);
    res.json([userMsg, botMsg]);
};
exports.postMessage = postMessage;
