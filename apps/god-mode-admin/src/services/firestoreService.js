import { db } from '../lib/firebase';
import { doc, getDoc, setDoc, collection, onSnapshot, query, orderBy, limit } from "firebase/firestore";

export const CONFIG_COLLECTION = 'system_config';
export const PROMPT_DOC_ID = 'gemini_logic';

/**
 * Save the system prompt configuration.
 */
export async function saveSystemConfig(prompt, temperature, mode) {
    try {
        const docRef = doc(db, CONFIG_COLLECTION, PROMPT_DOC_ID);
        await setDoc(docRef, {
            systemPrompt: prompt,
            temperature: parseFloat(temperature),
            mode: mode,
            updatedAt: new Date().toISOString()
        });
        return true;
    } catch (error) {
        console.error("Error saving config:", error);
        return false;
    }
}

/**
 * Subscribe to real-time scan logs.
 * @param {Function} callback 
 */
export function subscribeToScanLogs(callback) {
    const q = query(collection(db, 'scan_logs'), orderBy('timestamp', 'desc'), limit(50));
    return onSnapshot(q, (snapshot) => {
        const logs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(logs);
    });
}
