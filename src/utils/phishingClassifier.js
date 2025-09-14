import fs from 'fs/promises';
import path from 'path';
import { OpenAI } from 'openai';

export const classifyImage = async (imagePath) => {
  try {
    // Inicializar OpenAI solo cuando se use la función
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY environment variable is required');
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const imageBuffer = await fs.readFile(imagePath);
    const base64Image = imageBuffer.toString('base64');

    const promptPath = path.resolve('src/prompts/phishing_prompt.txt');
    const prompt = await fs.readFile(promptPath, 'utf-8');

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "Eres un analizador anti-phishing que responde estrictamente en formato JSON." },
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`,
              },
            },
          ]
        }
      ],
      max_tokens: 1000,
    });

    const responseText = response.choices[0].message.content;

    // Limpiar el formato Markdown de la respuesta
    const cleanedResponseText = responseText.replace(/^```json\n|```$/g, "");

    // Validar si la respuesta es un JSON válido
    let parsedResponse;
    try {
      parsedResponse = JSON.parse(cleanedResponseText);
    } catch (jsonError) {
      console.error("La respuesta de la API no es un JSON válido:", cleanedResponseText);
      throw new Error("Respuesta no válida de la API de OpenAI");
    }

    return parsedResponse;
  } catch (error) {
    console.error("Error al clasificar la imagen:", error);
    throw error;
  }
};
