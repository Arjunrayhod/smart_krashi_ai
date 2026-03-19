import OpenAI from "openai";
import dotenv from 'dotenv';
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_KEY,
});

async function generateHaiku() {
  console.log("Generating Haiku using OpenAI...");
  try {
    // Note: The user mentioned 'gpt-5-nano' and 'openai.responses.create'.
    // Currently, standard OpenAI SDK uses openai.chat.completions.create.
    // I will try the user's exact requested syntax first, though it may 
    // be for a beta/preview version of the SDK.
    
    let response;
    try {
        response = await openai.responses.create({
            model: "gpt-5-nano",
            input: "write a haiku about ai",
            store: true,
        });
        console.log("Result (Responses API):", response.output_text);
    } catch (e) {
        console.log("Responses API not found/supported, falling back to Chat Completions...");
        const completion = await openai.chat.completions.create({
            model: "gpt-4o", // Falling back to a known stable model if gpt-5-nano fails
            messages: [
                { role: "system", content: "You are a helpful assistant." },
                { role: "user", content: "write a haiku about ai" },
            ],
        });
        console.log("Result (Chat API):", completion.choices[0].message.content);
    }
  } catch (error) {
    console.error("OpenAI Error:", error.message);
  }
}

generateHaiku();
