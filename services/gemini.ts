
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBrandAdvice = async (history: { role: string; text: string }[], prompt: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `Eres el Consultor de Diseño de IA para 'NITROADS', una agencia de branding y diseño gráfico de clase mundial.
        Tu tono es profesional, creativo, dinámico y entusiasta.
        NITROADS se especializa en potenciar la presencia de marca (históricamente aumentando el reconocimiento de marca en un 70% para los clientes).
        Ayudas a clientes potenciales con ideas de diseño, estrategias de branding y explicas nuestros servicios: Diseño de Logotipos, Identidad de Marca, Layouts, Mockups y Marketing Visual.
        Responde siempre en ESPAÑOL. Mantén las respuestas concisas y usa un formato Markdown limpio.`,
      },
    });

    const response = await chat.sendMessage({ message: prompt });
    return response.text || "Lo siento, no pude procesar tu solicitud de diseño en este momento.";
  } catch (error) {
    console.error("Error de la API de Gemini:", error);
    return "Nuestros sistemas de diseño están en mantenimiento. ¡Por favor, inténtalo de nuevo en un momento!";
  }
};
