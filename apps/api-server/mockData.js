// Initial data to populate the In-Memory SQL Database

const users = [
    { id: 'user_1', name: 'Elena Rose', email: 'elena@example.com', credits: 1240 }
];

const products = [
    {
        id: 1,
        brand: "Vintner’s Daughter",
        name: "Active Botanical Serum",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtYYS9NQSJyjQ2iJlD6W1N8yzg6kd4jgRbUq7Aw7tNLhNZCklbyQYt3PQq7ACj8-hSCGlCvkR4P1UwUymRv7-WgHkFmWIRZ8w7HfqZC6P8FZtHwRdn-SAgQsj87TaXTjzf3ay1YR0_r2DERT5CoMnAWc_RKcNVjfF1qKRLs8ThiHsWO-0hCDFiUkfikTXKm6DNXdM95Tu2E69aiY6b7w4uYx4d45P5QuLNEpzbO-1T0nOa5zW8yG6CzPQFp5e8a_fdwNvD6HdVqVYV",
        category: "Serum",
        price: 185.00
    },
    {
        id: 2,
        brand: "La Mer",
        name: "Crème de la Mer",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAodga8AMWsTtSG9lYsLIoONbb2BsT9t6u_g2-3ooHKuwnZupSa1aHtPqRRFzRnXY4KlNbFDIbGxHTndyWlbaP4kIDiCSQf0siKHuy_BEfVsBQeKiXzjTvImnjG1cgPbTzrl3gW-Rsl-wtO-49_Ukf80BSlrjlIXOt1A2oHRbMJIe669gWZL8OZN5kDn-WQ-5Qm9n1picBs23LBedH8kVwK8kZeGfrtcFZOrDDL16oTtQgIwkqXiHuM1dqjsZX7lFfXUpA3fOvGOsRm",
        category: "Moisturizer",
        price: 380.00
    },
    {
        id: 3,
        brand: "SkinCeuticals",
        name: "C E Ferulic",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6BaXdVhybo0iDQSX6i7reu-IRZavLz4M82QSRR2OBw0-O4O9vOdGL6JJsMMEsSKSd0uPWOOUI6aVqhnA5OKs7M4ter3pDnxeiy05XSgiqF9GQOW_XyYnLpWWwUBV5U0Pp23L_95GY0Tm8lltflXkJvA1IuhPSl4eljpgX9Veu-r8aJK1FkPjpYvu8wKAT0F9bK5v3GSJxZs3VgMjKMRdDWquJMaDhqncJsYWZmUtkf32ksuPt3vGa-yIo1LERsgBwb_ckdA1DBA45",
        category: "Serum",
        price: 169.00
    }
];

const pantry_items = [
    {
        id: 101,
        user_id: 'user_1',
        product_id: 1,
        expiry_date: '2026-10-15',
        opened_date: '2025-01-15',
        fill_level: 85,
        status: 'Fresh'
    },
    {
        id: 102,
        user_id: 'user_1',
        product_id: 2,
        expiry_date: '2026-02-01',
        opened_date: '2024-08-10',
        fill_level: 15,
        status: 'Warning'
    }
];

module.exports = { users, products, pantry_items };
