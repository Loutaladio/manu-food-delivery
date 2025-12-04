import { drizzle } from "drizzle-orm/mysql2";

const db = drizzle(process.env.DATABASE_URL);

async function seed() {
  console.log("🌱 Seeding database...");

  // Categories
  const categories = [
    { name: "Bissap", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200" },
    { name: "Tangawis", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200" },
    { name: "Variétés", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200" },
    { name: "Coca-cola", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200" },
  ];

  console.log("Inserting categories...");
  await db.execute(`INSERT INTO categories (name, image, createdAt) VALUES 
    ('Bissap', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200', NOW()),
    ('Tangawis', 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200', NOW()),
    ('Variétés', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200', NOW()),
    ('Coca-cola', 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', NOW())`);

  console.log("Inserting dishes...");
  await db.execute(`INSERT INTO dishes (name, description, image, price, calories, proteins, carbs, rating, ratingCount, prepTime, categoryId, isSpicy, isVegetarian, isPopular, createdAt, updatedAt) VALUES 
    ('Salade de légumes', 'Salade fraîche avec légumes variés', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400', 50000, 150, 5, 20, 45, 50, 10, 3, 0, 1, 1, NOW(), NOW()),
    ('Viande de légumes', 'Plat de viande avec légumes', 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400', 150000, 450, 35, 40, 48, 80, 15, 3, 0, 0, 1, NOW(), NOW()),
    ('Place-to-be', 'Aloco au riz', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400', 25000, 300, 10, 60, 45, 50, 12, 3, 0, 0, 1, NOW(), NOW()),
    ('Moka', 'Attiéké poisson', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400', 455000, 3500, 500, 3000, 48, 50, 15, 3, 1, 0, 1, NOW(), NOW()),
    ('A-Food', 'Plat traditionnel africain', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', 35000, 400, 20, 50, 42, 30, 15, 3, 1, 0, 0, NOW(), NOW()),
    ('Franco-Italian', 'Fusion franco-italienne', 'https://images.unsplash.com/photo-1572441713132-c542fc4fe282?w=400', 45000, 500, 25, 55, 46, 40, 15, 3, 0, 0, 0, NOW(), NOW()),
    ('Poulet Braisé', 'Poulet grillé à la braise', 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400', 200000, 550, 45, 30, 47, 60, 20, 3, 1, 0, 1, NOW(), NOW()),
    ('Ndolé', 'Plat traditionnel camerounais', 'https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=400', 180000, 480, 30, 45, 49, 70, 25, 3, 1, 0, 1, NOW(), NOW())`);

  console.log("✅ Database seeded successfully!");
}

seed().catch(console.error);
