import IDataProvider from './IDataProvider';

const API_BASE = 'http://localhost:3000/api';

class PostgresProvider extends IDataProvider {
    async getPantryItems(userId) {
        try {
            const response = await fetch(`${API_BASE}/users/${userId}/pantry`);
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error("PostgresProvider Error:", error);
            return [];
        }
    }

    async addPantryItem(item) {
        try {
            const response = await fetch(`${API_BASE}/pantry`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(item)
            });
            return await response.json();
        } catch (error) {
            console.error("PostgresProvider Error:", error);
            throw error;
        }
    }

    async getUserProfile(userId) {
        try {
            const response = await fetch(`${API_BASE}/users/${userId}`);
            return await response.json();
        } catch (error) {
            console.error("PostgresProvider Error:", error);
            return null;
        }
    }
}

export default new PostgresProvider();
