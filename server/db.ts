import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Categories queries
export async function getAllCategories() {
  const db = await getDb();
  if (!db) return [];
  const { categories } = await import("../drizzle/schema");
  return db.select().from(categories);
}

// Dishes queries
export async function getAllDishes() {
  const db = await getDb();
  if (!db) return [];
  const { dishes } = await import("../drizzle/schema");
  return db.select().from(dishes);
}

export async function getDishById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const { dishes } = await import("../drizzle/schema");
  const result = await db.select().from(dishes).where(eq(dishes.id, id)).limit(1);
  return result[0];
}

export async function getDishesByCategory(categoryId: number) {
  const db = await getDb();
  if (!db) return [];
  const { dishes } = await import("../drizzle/schema");
  return db.select().from(dishes).where(eq(dishes.categoryId, categoryId));
}

export async function getPopularDishes() {
  const db = await getDb();
  if (!db) return [];
  const { dishes } = await import("../drizzle/schema");
  return db.select().from(dishes).where(eq(dishes.isPopular, 1));
}

export async function searchDishes(query: string) {
  const db = await getDb();
  if (!db) return [];
  const { dishes } = await import("../drizzle/schema");
  const { like } = await import("drizzle-orm");
  return db.select().from(dishes).where(like(dishes.name, `%${query}%`));
}

// Cart queries
export async function getCartItems(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { cartItems, dishes } = await import("../drizzle/schema");
  return db.select({
    id: cartItems.id,
    quantity: cartItems.quantity,
    dish: dishes,
  }).from(cartItems)
    .leftJoin(dishes, eq(cartItems.dishId, dishes.id))
    .where(eq(cartItems.userId, userId));
}

export async function addToCart(userId: number, dishId: number, quantity: number = 1) {
  const db = await getDb();
  if (!db) return null;
  const { cartItems } = await import("../drizzle/schema");
  
  // Check if item already exists
  const { and } = await import("drizzle-orm");
  const existing = await db.select().from(cartItems)
    .where(and(eq(cartItems.userId, userId), eq(cartItems.dishId, dishId)))
    .limit(1);
  
  if (existing.length > 0) {
    // Update quantity
    await db.update(cartItems)
      .set({ quantity: existing[0].quantity + quantity })
      .where(eq(cartItems.id, existing[0].id));
    return existing[0].id;
  } else {
    // Insert new item
    const result = await db.insert(cartItems).values({ userId, dishId, quantity });
    return result[0]?.insertId;
  }
}

export async function updateCartItemQuantity(cartItemId: number, quantity: number) {
  const db = await getDb();
  if (!db) return;
  const { cartItems } = await import("../drizzle/schema");
  await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, cartItemId));
}

export async function removeFromCart(cartItemId: number) {
  const db = await getDb();
  if (!db) return;
  const { cartItems } = await import("../drizzle/schema");
  await db.delete(cartItems).where(eq(cartItems.id, cartItemId));
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) return;
  const { cartItems } = await import("../drizzle/schema");
  await db.delete(cartItems).where(eq(cartItems.userId, userId));
}

// Favorites queries
export async function getFavorites(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { favorites, dishes } = await import("../drizzle/schema");
  return db.select({
    id: favorites.id,
    dish: dishes,
  }).from(favorites)
    .leftJoin(dishes, eq(favorites.dishId, dishes.id))
    .where(eq(favorites.userId, userId));
}

export async function addToFavorites(userId: number, dishId: number) {
  const db = await getDb();
  if (!db) return;
  const { favorites } = await import("../drizzle/schema");
  await db.insert(favorites).values({ userId, dishId });
}

export async function removeFromFavorites(favoriteId: number) {
  const db = await getDb();
  if (!db) return;
  const { favorites } = await import("../drizzle/schema");
  await db.delete(favorites).where(eq(favorites.id, favoriteId));
}

export async function isFavorite(userId: number, dishId: number) {
  const db = await getDb();
  if (!db) return false;
  const { favorites } = await import("../drizzle/schema");
  const { and } = await import("drizzle-orm");
  const result = await db.select().from(favorites)
    .where(and(eq(favorites.userId, userId), eq(favorites.dishId, dishId)))
    .limit(1);
  return result.length > 0;
}

// Orders queries
export async function getUserOrders(userId: number) {
  const db = await getDb();
  if (!db) return [];
  const { orders } = await import("../drizzle/schema");
  return db.select().from(orders).where(eq(orders.userId, userId));
}

export async function getOrderById(orderId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const { orders } = await import("../drizzle/schema");
  const result = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
  return result[0];
}

export async function getOrderItems(orderId: number) {
  const db = await getDb();
  if (!db) return [];
  const { orderItems } = await import("../drizzle/schema");
  return db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
}

export async function createOrder(userId: number, totalAmount: number, deliveryAddress: string) {
  const db = await getDb();
  if (!db) return null;
  const { orders } = await import("../drizzle/schema");
  const result = await db.insert(orders).values({ userId, totalAmount, deliveryAddress });
  return result[0]?.insertId;
}

export async function addOrderItem(orderId: number, dishId: number, dishName: string, dishPrice: number, quantity: number) {
  const db = await getDb();
  if (!db) return;
  const { orderItems } = await import("../drizzle/schema");
  await db.insert(orderItems).values({ orderId, dishId, dishName, dishPrice, quantity });
}

// User balance queries
export async function getUserBalance(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const { userBalance } = await import("../drizzle/schema");
  const result = await db.select().from(userBalance).where(eq(userBalance.userId, userId)).limit(1);
  return result[0];
}

export async function updateUserBalance(userId: number, amount: number) {
  const db = await getDb();
  if (!db) return;
  const { userBalance } = await import("../drizzle/schema");
  
  const existing = await getUserBalance(userId);
  if (existing) {
    await db.update(userBalance).set({ balance: amount }).where(eq(userBalance.userId, userId));
  } else {
    await db.insert(userBalance).values({ userId, balance: amount });
  }
}
