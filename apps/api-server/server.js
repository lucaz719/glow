const express = require('express');
const cors = require('cors');
const alasql = require('alasql');
const { users, products, pantry_items } = require('./mockData');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Initialize In-Memory SQL Database
console.log("Initializing SQL Database...");
alasql("CREATE TABLE users (id STRING, name STRING, email STRING, credits INT)");
alasql("CREATE TABLE products (id INT, brand STRING, name STRING, image STRING, category STRING, price MONEY)");
alasql("CREATE TABLE pantry_items (id INT AUTOINCREMENT, user_id STRING, product_id INT, expiry_date DATE, opened_date DATE, fill_level INT, status STRING)");

// Populate Tables
alasql.tables.users.data = users;
alasql.tables.products.data = products;
alasql.tables.pantry_items.data = pantry_items;

console.log("Database seeded.");

// --- API Routes (Mimicking what a Real Postgres API would look like) ---

// Get User Profile
app.get('/api/users/:id', (req, res) => {
    const { id } = req.params;
    const user = alasql(`SELECT * FROM users WHERE id = ?`, [id])[0];
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: "User not found" });
    }
});

// Get User's Pantry (JOIN query demo)
app.get('/api/users/:id/pantry', (req, res) => {
    const { id } = req.params;
    const query = `
        SELECT p.*, i.id as pantry_id, i.expiry_date, i.opened_date, i.fill_level, i.status 
        FROM pantry_items i 
        JOIN products p ON i.product_id = p.id 
        WHERE i.user_id = ?
    `;
    const items = alasql(query, [id]);
    res.json(items);
});

// Add Item to Pantry (INSERT)
app.post('/api/pantry', (req, res) => {
    const { user_id, product_id, expiry_date, opened_date } = req.body;

    // Simulate complex SQL logic
    try {
        const result = alasql(`
            INSERT INTO pantry_items (user_id, product_id, expiry_date, opened_date, fill_level, status)
            VALUES (?, ?, ?, ?, 100, 'Fresh')
        `, [user_id, product_id, expiry_date, opened_date]);

        // Fetch the newly added item to return it (simulating RETURNING *)
        const newItem = alasql(`
            SELECT p.*, i.id as pantry_id, i.expiry_date, i.opened_date, i.fill_level, i.status 
            FROM pantry_items i 
            JOIN products p ON i.product_id = p.id 
            WHERE i.id = ?
        `, [alasql.autoval('pantry_items')]); // This might need adjustment based on AlaSQL version, using last ID logic mostly.

        // Simpler way for Mock:
        const insertedId = alasql.tables.pantry_items.data[alasql.tables.pantry_items.data.length - 1].id;
        const freshItem = alasql(`
             SELECT p.*, i.id as pantry_id, i.expiry_date, i.opened_date, i.fill_level, i.status 
            FROM pantry_items i 
            JOIN products p ON i.product_id = p.id 
            WHERE i.id = ?
        `, [insertedId])[0];

        res.status(201).json(freshItem);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
});

// Root
app.get('/', (req, res) => {
    res.send("Glow-Shield API Server (Postgres-Mode) is Running.");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Database Strategy: MOCK_POSTGRES (AlaSQL)`);
});
