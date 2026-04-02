import "dotenv/config";
import OpenAI from "openai";

const OpenAiKey = process.env.OPENAI_API_KEY;

const client = new OpenAI({apiKey: OpenAiKey});

const response = await client.responses.create({
    model: "gpt-4o-mini",
    input: "is it worth it to settle in Austin, Texas? and what is the salary of a software engineer in Austin, Texas?",
    temperature: 0.4,
    max_output_tokens: 1000,
    top_p: 1,
});

console.log(response);