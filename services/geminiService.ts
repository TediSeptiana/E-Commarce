
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage, Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getShoppingAdvice = async (
  query: string,
  history: ChatMessage[],
  currentProducts: Product[]
): Promise<{ text: string; links: { title: string; uri: string }[] }> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are Lumina, an expert shopping assistant for Lumina Luxe E-commerce.
        You have access to the following product catalog: ${JSON.stringify(currentProducts)}.
        Your goal is to help users find the best products based on their needs.
        Be polite, concise, and helpful. Use Google Search to find real-world comparisons or latest trends if the user asks for things outside the catalog.
        Always reference catalog products when possible.`,
        tools: [{ googleSearch: {} }]
      }
    });

    // Format history for the chat API
    // (Note: chat.sendMessage takes a simple string, and the history is handled by the Chat object internally if we keep the instance)
    // However, for this implementation, we'll use a one-off call with grounding context for simplicity.
    
    const response: GenerateContentResponse = await chat.sendMessage({ message: query });
    
    const text = response.text || "I'm sorry, I couldn't process that request.";
    const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || 'Related Link',
      uri: chunk.web?.uri || '#'
    })) || [];

    return { text, links };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { 
      text: "I'm having a bit of trouble connecting to my brain right now. Please try again later!", 
      links: [] 
    };
  }
};

export const getProductRecommendations = async (product: Product): Promise<string[]> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Based on the product "${product.name}" (${product.category}), suggest 3 similar categories or types of items a user might be interested in. Return only a comma-separated list of names.`,
        });
        return response.text?.split(',').map(s => s.trim()) || [];
    } catch (e) {
        return [];
    }
};
