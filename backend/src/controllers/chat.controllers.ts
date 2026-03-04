import type { Request, Response } from "express";
import { ChatService } from "../services/chat.service.js";


const chatService = new ChatService();

export const chatHandler = async (req: Request, res: Response) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            res.status(400).json({ error: "Prompt is required" });
            return;
        }

        // Set headers for streaming response
        res.setHeader("Content-Type", "text/event-stream");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Connection", "keep-alive");

        // Call our LangChain service to get a stream of responses
        const stream = await chatService.streamChat(prompt);

        // Iterate over the stream and send each chunk to the client as it arrives
        for await (const chunk of stream) {
            res.write(`${chunk}`); // Send chunk as Server-Sent Event
        }

        // End the response when the stream is done
        res.end();

    } catch (error) {
        console.error("Error in chatHandler:", error);
        res.status(500).write('An error occurred while processing your request.');
        res.end();
    }
}