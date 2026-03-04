
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { StringOutputParser } from "@langchain/core/output_parsers";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

export class ChatService {
    private model: ChatGoogleGenerativeAI;

    constructor() {
        //Intialize the Gemini model
        this.model = new ChatGoogleGenerativeAI({
            model: 'models/gemini-2.5-flash',
            maxOutputTokens: 2048,
            apiKey: process.env.GOOGLE_API_KEY || "",
        });
    }

    // We return a stream so the frontend can show words as they are generated
    async streamChat(prompt: string) {
        // StringOutputParser cleans up the output by removing newlines and extra spaces
        const parser = new StringOutputParser();

        // Create a chain: Pass prompt to model, then parse the output
        const chain = this.model.pipe(parser);

        // Return the stream of parsed output in chunks
        return await chain.stream(prompt);
    }
}