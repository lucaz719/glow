/**
 * Interface for Data Providers
 * All providers must implement these methods.
 */
class IDataProvider {
    async getPantryItems(userId) { throw new Error("Method not implemented"); }
    async addPantryItem(item) { throw new Error("Method not implemented"); }
    async updatePantryItem(id, updates) { throw new Error("Method not implemented"); }
    async getProduct(barcode) { throw new Error("Method not implemented"); }
    async getUserProfile(userId) { throw new Error("Method not implemented"); }
}

export default IDataProvider;
