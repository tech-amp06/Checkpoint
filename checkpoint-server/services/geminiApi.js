// server/controllers/gemini.js
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.0-flash',
  systemInstruction: `
    
  `
});

// Fixed: Pure JavaScript default export
export default async function generateGemini(req, res) {
  try {
    const { message } = req.body;
    // const result = await model.generateContent(message);
    const result = "This is a dummy response from Gemini API.";
    return res.status(200).json({ text: result });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}