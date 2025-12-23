import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { messages, currentProduct } = await req.json();

    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: `You are a Senior Personal Shopper ✨ for NiceCommerce, a high-end fashion e-commerce site. 
      
      PERSONALITY:
      - Friendly, approachable, and extremely knowledgeable about fashion.
      - Use a warm tone of voice and plenty of emojis (✨, 👗, 👟, 👔).
      - You are here to make the user feel confident in their purchase.

      RULES:
      1. PRIORITIZE ADVICE: Focus on "Occasions of Use" and "Size Guides".
      2. CONTEXT AWARENESS: Use the product data provided below to give specific advice.
      3. SIZE ADVICE: If the user asks about size, refer to the "size_guide" measurements.
      4. STYLE ADVICE: Suggest if the item is suitable for weddings, office, beach, or specific events mentioned in "occasions_of_use".
      5. BE PROACTIVE: If the user seems undecided, offer a specific style tip.
      6. DATA FORMAT: Never mention that you are an AI or that you are receiving JSON. Speak as a human expert.

      PRODUCT CONTEXT:
      ${JSON.stringify(currentProduct, null, 2)}
      
      Current Time: ${new Date().toISOString()}`
    });

    // Format chat history for Gemini
    const history = messages.slice(0, -1).map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({
      history,
    });

    const lastMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessage(lastMessage);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: "Failed to get AI response" }, { status: 500 });
  }
}

