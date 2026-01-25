// MOCK SERVICE - BYPASSING FIREBASE FOR DEMO
// import { db } from '../lib/firebase';
// import { doc, getDoc, collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";

export const CONFIG_COLLECTION = 'system_config';
export const PROMPT_DOC_ID = 'gemini_logic';

/**
 * Add an item to the user's pantry.
 * @param {Object} item - { name, brand, batchCode, verified }
 */
export async function addToPantry(item) {
    console.log("[MOCK] Adding to pantry:", item);
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay
    return true;
}

/**
 * Log a scan attempt for the heatmap.
 */
export async function logScanAttempt(data) {
    console.log("[MOCK] Logging scan:", data);
    return true;
}

/**
 * Get items from the pantry.
 */
export async function getPantryItems() {
    console.log("[MOCK] Fetching pantry items...");
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
        { id: '1', brand: "Vintner’s Daughter", name: "Active Botanical Serum", expiryStatus: "Fresh", fillLevel: 85 },
        { id: '2', brand: "La Mer", name: "Crème de la Mer", expiryStatus: "Warning", fillLevel: 15 },
        // ... more mock data if needed
    ];
}

/**
 * Get the current system configuration.
 */
export async function getSystemConfig() {
    return {
        // Mock config if needed
        version: "1.0",
        maintenanceMode: false
    };
}
