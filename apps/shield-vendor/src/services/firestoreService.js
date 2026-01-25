import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";

export const PRODUCTS_COLLECTION = 'products';
export const TOKENS_COLLECTION = 'tokens';

/**
 * Mint a new product token.
 * @param {Object} tokenData - { name, brand, batchId, initialStock }
 */
export async function mintToken(tokenData) {
    try {
        const docRef = await addDoc(collection(db, TOKENS_COLLECTION), {
            ...tokenData,
            createdAt: serverTimestamp(),
            status: 'Active',
            remainingStock: tokenData.initialStock
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Error minting token:", error);
        return { success: false, error };
    }
}

/**
 * Get all tokens for this vendor.
 * (Mocking vendor ID filtering for now)
 */
export async function getVendorTokens() {
    try {
        const querySnapshot = await getDocs(collection(db, TOKENS_COLLECTION));
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching tokens:", error);
        return [];
    }
}
