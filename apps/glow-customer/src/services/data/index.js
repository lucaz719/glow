import PostgresProvider from './PostgresProvider';
import FirebaseProvider from './FirebaseProvider';

// Use environment variable to determine strategy
// VITE_DB_STRATEGY used by Vite
const STRATEGY = import.meta.env.VITE_DB_STRATEGY || 'FIREBASE'; // Default to FIREBASE (Mock) for safety

console.log(`[DataService] Using Strategy: ${STRATEGY}`);

const DataProvider = STRATEGY === 'POSTGRES' ? PostgresProvider : FirebaseProvider;

export default DataProvider;
