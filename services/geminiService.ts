import { GoogleGenAI } from "@google/genai";
import { GeneratedContent, Source } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTweet = async (
  topicContext: string, 
  customTopic?: string,
  useRealTime: boolean = false
): Promise<GeneratedContent> => {
  const subject = customTopic || topicContext;
  
  // Costruiamo il prompt in base alla modalità
  let basePrompt = "";
  
  if (useRealTime) {
    basePrompt = `
      Agisci come un esperto social media manager.
      
      Obiettivo: Cerca le ULTIME notizie o trend attuali riguardanti "${subject}" e scrivi un tweet virale basato su una di queste notizie reali.
      
      Requisiti:
      1. Usa le informazioni trovate tramite Google Search per dare concretezza.
      2. Inizia con una Hook forte che attiri l'attenzione.
      3. Sintetizza la notizia in modo accattivante (max 280 caratteri totali).
      4. Includi 2 hashtag pertinenti.
      5. NON includere URL nel testo del tweet (li gestirò a parte).
      6. Tono: Intelligente, aggiornato, sorprendente.
    `;
  } else {
    basePrompt = `
      Agisci come un social media manager esperto in viralità.
      
      Obiettivo: Scrivi un singolo tweet accattivante basato su questo argomento: "${subject}".
      
      Requisiti:
      1. Inizia con una "Hook" forte (domanda retorica o fatto shock).
      2. Condividi una "curiosità dal mondo" o un fatto affascinante (evergreen).
      3. Usa un tono colloquiale ma intelligente.
      4. Includi 2 hashtag pertinenti.
      5. Lunghezza massima: 280 caratteri.
    `;
  }

  try {
    const modelId = useRealTime ? 'gemini-3-pro-preview' : 'gemini-2.5-flash';

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Uso Flash per velocità, o Pro se richiesto ragionamento complesso, qui Flash va bene con tools
      contents: basePrompt,
      config: useRealTime ? {
        tools: [{ googleSearch: {} }]
      } : undefined
    });

    const text = response.text || "Impossibile generare il contenuto al momento.";
    
    // Estrazione Fonti (Grounding Metadata)
    const sources: Source[] = [];
    
    if (useRealTime && response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
      response.candidates[0].groundingMetadata.groundingChunks.forEach((chunk: any) => {
        if (chunk.web?.uri && chunk.web?.title) {
          sources.push({
            title: chunk.web.title,
            url: chunk.web.uri
          });
        }
      });
    }

    // Rimuovi duplicati dalle fonti basandoti sull'URL
    const uniqueSources = Array.from(new Map(sources.map(item => [item.url, item])).values());

    return {
      text: text,
      hashtags: [], // Gli hashtag sono inclusi nel testo generato
      sources: uniqueSources
    };

  } catch (error) {
    console.error("Error generating tweet:", error);
    throw new Error("Errore durante la comunicazione con l'IA.");
  }
};