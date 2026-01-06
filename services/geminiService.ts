
import { GoogleGenAI, Type } from "@google/genai";
import { Worksheet, Level, TargetAudience, MicrotareaTemplate } from "../types";

export const generateELEWorksheet = async (
  topic: string,
  level: Level,
  audience: TargetAudience,
  template: MicrotareaTemplate
): Promise<Worksheet> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const templateInstructions = template === MicrotareaTemplate.Custom 
    ? "un reto comunicativo creativo y moderno"
    : `una actividad basada específicamente en el formato: ${template}`;

  // 1. Generate Structured Content
  const textResponse = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Eres un experto creador de materiales para profesores de Español como Lengua Extranjera (ELE), especializado en adolescentes (12-18 años). 
    Diseña una ficha didáctica VISUALMENTE ATRACTIVA y MUY MOTIVADORA sobre el tema: "${topic}".
    Nivel de los estudiantes: ${level}.
    Público objetivo: ${audience} (Enfoque principal: ADOLESCENTES).
    
    REGLAS CRÍTICAS:
    1. Si el tema es LITERARIO o HISTÓRICO, debes conectarlo OBLIGATORIAMENTE con el PRESENTE (ej: redes sociales, memes, dilemas modernos, apps, tendencias).
    2. La "Microtarea" DEBE SER: ${templateInstructions}. 
       - Si es TikTok: guion con hashtags y descripción de visuales.
       - Si es Twitter: un hilo de al menos 3 tuits con emojis.
       - Si es WhatsApp: una captura de chat ficticia con un conflicto o pregunta.
       - Si es Podcast: guion para una intro o un "hot take" de 1 minuto.
       - Si es Post para Redes Sociales: pie de foto (caption) creativo, selección de emojis y descripción de la imagen/estética.
       - Si es Diálogo corto / Chat: una conversación dinámica entre dos personajes con lenguaje coloquial adecuado al nivel y un desenlace divertido.
    3. El lenguaje debe ser natural pero adecuado al nivel educativo.
    
    La ficha debe incluir:
    1. Un título "clickbait" o muy llamativo para jóvenes.
    2. Puntos gramaticales clave.
    3. Vocabulario "cool" o esencial para el reto.
    4. Una "Microtarea": actividad de 15-20 min.
    5. Notas para el profesor con consejos de gamificación.
    6. Una nota cultural que parezca un "fun fact" de internet.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          level: { type: Type.STRING },
          targetAudience: { type: Type.STRING },
          grammarPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          vocabulary: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          microtarea: {
            type: Type.OBJECT,
            properties: {
              instruction: { type: Type.STRING },
              activity: { type: Type.STRING },
              estimatedTime: { type: Type.STRING }
            },
            required: ["instruction", "activity", "estimatedTime"]
          },
          teacherNotes: { type: Type.STRING },
          culturalNote: { type: Type.STRING }
        },
        required: ["title", "level", "targetAudience", "grammarPoints", "vocabulary", "microtarea", "teacherNotes"]
      }
    }
  });

  const text = textResponse.text;
  if (!text) {
    throw new Error("No se pudo generar el contenido de la ficha.");
  }

  const worksheetData = JSON.parse(text) as Worksheet;

  // 2. Generate Thematic Image with Imagen 4.0
  let imageUrl = "";
  try {
    const imageResponse = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `A high-quality, modern, and vibrant thematic illustration for a classroom worksheet titled "${worksheetData.title}" about "${topic}". The style should be appealing to teenagers (Gen Z), using a professional yet creative aesthetic. If the theme is literary, blend classic elements with modern digital culture (memes, social media icons, neon accents). 1k resolution, clean composition.`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '16:9',
      },
    });

    if (imageResponse.generatedImages && imageResponse.generatedImages.length > 0) {
      const base64Image = imageResponse.generatedImages[0].image.imageBytes;
      imageUrl = `data:image/jpeg;base64,${base64Image}`;
    }
  } catch (imageError) {
    console.error("Error generating image:", imageError);
    // Fallback if image generation fails
  }

  return { ...worksheetData, imageUrl };
};
