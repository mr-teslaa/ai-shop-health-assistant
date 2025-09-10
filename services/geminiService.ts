
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { ScanResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
    type: Type.OBJECT,
    properties: {
        scan_id: { type: Type.STRING },
        product: {
            type: Type.OBJECT,
            properties: {
                barcode: { type: Type.STRING, nullable: true },
                name: { type: Type.STRING, nullable: true },
                brand: { type: Type.STRING, nullable: true },
                product_source: { type: Type.STRING, nullable: true },
            },
        },
        raw_ocr_text: { type: Type.STRING, nullable: true },
        parsed_ingredients: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    original: { type: Type.STRING },
                    normalized: { type: Type.STRING },
                    category: { type: Type.STRING },
                    is_allergen: { type: Type.BOOLEAN },
                    is_added_sugar: { type: Type.BOOLEAN },
                    e_number: { type: Type.STRING, nullable: true },
                    confidence: { type: Type.NUMBER },
                    text_span: { type: Type.STRING, nullable: true },
                },
            },
        },
        flags: {
            type: Type.OBJECT,
            properties: {
                allergens: { type: Type.ARRAY, items: { type: Type.STRING } },
                high_sugar: { type: Type.BOOLEAN },
                high_salt: { type: Type.BOOLEAN },
                additives_present: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
        },
        risk_score: { type: Type.NUMBER },
        confidence: { type: Type.NUMBER },
        confidence_low: { type: Type.BOOLEAN },
        human_summary: { type: Type.STRING },
        badge: { type: Type.STRING },
        suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
    },
};


export const analyzeProductImage = async (base64ImageData: string, mimeType: string): Promise<ScanResult> => {
    const model = 'gemini-2.5-flash';

    const textPart = {
        text: `You are "ShopHealth Assistant" — an expert product + ML engineer. Analyze the provided image of a product's ingredients list.
        Extract the product name, barcode (if visible), and the full ingredients list.
        Analyze the ingredients to identify allergens (like milk, soy, nuts, gluten), additives, sweeteners, and preservatives.
        You MUST return a valid JSON object that strictly adheres to the provided schema. Do not include any other text, explanations, or markdown formatting.
        - If confidence in any key extraction is low, set confidence_low: true and provide suggestions for recapture.
        - For allergens, show the exact matched token.
        - Use the parsed_ingredients array to categorize each ingredient. Valid categories: "allergen", "additive", "sweetener", "preservative", "filler", "spice", "ingredient", "unknown".
        - Generate a concise, human-friendly summary and an overall risk badge ("green", "yellow", or "red").
        - The risk_score should be from 0 (very healthy) to 100 (very unhealthy).
        - The scan_id should be a new UUID.
        - Confidence should be a score from 0.0 to 1.0 representing your overall confidence in the analysis.`
    };

    const imagePart = {
        inlineData: {
            data: base64ImageData,
            mimeType: mimeType,
        },
    };

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: model,
            contents: { parts: [textPart, imagePart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: schema,
            }
        });

        const jsonString = response.text.trim();
        const result: ScanResult = JSON.parse(jsonString);
        return result;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to analyze the image. The AI model could not process the request.");
    }
};
