import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.VITE_GEMINI_KEY);

async function listModels() {
  try {
    // Note: listModels is not directly on genAI in some versions, 
    // but the error message suggested calling it.
    // In newer SDKs, you might need to use the REST API or 
    // check the model info.
    console.log("Checking model 'gemini-1.5-flash' info...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    console.log("Model object created successfully.");
    
    // Try a simple prompt to see if it works in node
    const result = await model.generateContent("test");
    console.log("Response:", result.response.text());
  } catch (error) {
    console.error("Diagnostic Error:", error);
  }
}

listModels();
