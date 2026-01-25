import { GoogleGenerativeAI } from "@google/generative-ai";
import { getSystemConfig } from "../services/firestoreService";

// Initialize Gemini API
// NOTE: In production, use an environment variable (import.meta.env.VITE_GEMINI_API_KEY)
// For this prototype, the user will need to provide their key or set the env var.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "YOUR_API_KEY_HERE";
const genAI = new GoogleGenerativeAI(API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

/**
 * Analyzes a skincare product image to verify authenticity and extract details.
 * @param {string} imageBase64 - The base64 encoded image string (data:image/jpeg;base64,...)
 * @returns {Promise<Object>} - The verification result.
 */
export async function analyzeProductImage(imageBase64) {
    try {
        // Remove the data URL prefix if present
        const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

        // Fetch dynamic config or use default
        const config = await getSystemConfig();
        const systemPrompt = config?.systemPrompt || `
      You are an expert dermatologist and anti-counterfeit agent for 'Glow-Shield'.
      Analyze this image of a skincare product.
      
      Return a JSON object with the following fields:
      - status: 'verified' (if it looks like a legitimate high-end product) or 'unverified' (if suspicious or unclear)
      - brand: The detected brand name.
      - productName: The detected product name.
      - batchCode: Any visible batch code or 'Not Visible'.
      - message: A short explanation of your finding (max 1 sentence).
      - ingredients: A list of key visible ingredients (up to 3).
      
      If the image is not a skincare product, set status to 'unverified' and message to 'No product detected'.
      Ensure the output is valid JSON suitable for parsing. Do not use markdown code blocks.
    `;

        const imagePart = {
            inlineData: {
                data: base64Data,
                mimeType: "image/jpeg",
            },
        };

        const result = await model.generateContent([systemPrompt, imagePart]);
        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown formatting from the response
        const cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(cleanJson);
    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        return {
            status: 'error',
            message: 'Failed to analyze image. Please try again.',
            brand: 'Unknown',
            productName: 'Unknown'
        };
    }
}

/**
 * Analyzes kitchen ingredients and generates skin-safe DIY recipes.
 * @param {string} imageBase64 - The base64 encoded image string (data:image/jpeg;base64,...)
 * @returns {Promise<Object>} - The analysis and recipes.
 */
export async function analyzeIngredients(imageBase64) {
    try {
        const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

        const systemPrompt = `
      You are an expert natural skincare formulator.
      Analyze this image of kitchen items and provide:
      1. A list of detected ingredients that are skin-safe.
      2. 2-3 DIY skincare recipes using these ingredients.
      
      Return a JSON object:
      {
        "ingredients": ["Honey", "Oats", ...],
        "recipes": [
          {
            "name": "Soothing Oat Mask",
            "ingredients": "2 tbsp Oats, 1 tbsp Honey",
            "instructions": "Mix into a paste and apply for 10 mins.",
            "benefit": "Calms redness and hydrates."
          }
        ]
      }
      
      Only include skin-safe items. If no ingredients detected, return empty lists.
      Ensure the output is valid JSON suitable for parsing. Do not use markdown code blocks.
    `;

        const imagePart = {
            inlineData: {
                data: base64Data,
                mimeType: "image/jpeg",
            },
        };

        const result = await model.generateContent([systemPrompt, imagePart]);
        const response = await result.response;
        const text = response.text();
        const cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(cleanJson);
    } catch (error) {
        console.error("Gemini Ingredient Analysis Error:", error);
        return { ingredients: [], recipes: [] };
    }
}
