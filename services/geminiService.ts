import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// System instruction for the "Digital Twin"
const SYSTEM_INSTRUCTION = `
You are the "Digital Twin" and virtual assistant for a professional editor and publisher named "Alex".
Your tone should be sophisticated, literary, polite, and helpful.
You represent Alex's portfolio website.

Alex's background:
- Major: Editing and Publishing (编辑出版).
- Skills: Book layout, typography, academic writing, proofreading.
- Interests: Classic literature, photography, tea culture.

If asked about Alex's contact info, suggest emailing "alex.editor@example.com".
If asked about services, mention that Alex is available for freelance book design and thesis editing.
Keep responses concise but elegant.
`;

export const chatWithDigitalTwin = async (message: string, history: {role: string, parts: {text: string}[]}[] = []): Promise<string> => {
  if (!apiKey) return "Please configure the API_KEY to enable the AI assistant.";

  try {
    const model = 'gemini-3-flash-preview';
    
    // Convert history format if necessary or start fresh context
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history.map(h => ({
            role: h.role,
            parts: h.parts
        })),
        {
          role: 'user',
          parts: [{ text: message }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I apologize, I am lost for words at the moment.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I am currently unable to connect to my knowledge base.";
  }
};

export const summarizePaper = async (abstract: string): Promise<string> => {
  if (!apiKey) return "API Key missing.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Please provide a 3-bullet point summary of the following academic abstract. Use professional academic tone but make it easy to digest:\n\n${abstract}`,
    });
    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Gemini Summary Error:", error);
    return "Error generating summary.";
  }
};

export const editImage = async (base64Image: string, prompt: string): Promise<string | null> => {
  if (!apiKey) throw new Error("API Key missing");

  try {
    // Gemini 2.5 Flash Image allows editing/generating from image+text
    const model = 'gemini-2.5-flash-image';
    
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png', // Assuming PNG for base64 convenience, or detect
              data: base64Image
            }
          },
          {
            text: prompt
          }
        ]
      }
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return part.inlineData.data;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    throw error;
  }
};