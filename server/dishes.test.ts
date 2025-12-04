import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createTestContext(): { ctx: TrpcContext } {
  const ctx: TrpcContext = {
    user: undefined,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("dishes procedures", () => {
  it("should list all dishes", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const dishes = await caller.dishes.list();

    expect(Array.isArray(dishes)).toBe(true);
    expect(dishes.length).toBeGreaterThan(0);
    
    // Check structure of first dish
    if (dishes.length > 0) {
      const dish = dishes[0];
      expect(dish).toHaveProperty("id");
      expect(dish).toHaveProperty("name");
      expect(dish).toHaveProperty("price");
      expect(dish).toHaveProperty("image");
    }
  });

  it("should get popular dishes", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const popularDishes = await caller.dishes.popular();

    expect(Array.isArray(popularDishes)).toBe(true);
    
    // All popular dishes should have isPopular = 1
    popularDishes.forEach((dish) => {
      expect(dish.isPopular).toBe(1);
    });
  });

  it("should search dishes by name", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const results = await caller.dishes.search({ query: "Salade" });

    expect(Array.isArray(results)).toBe(true);
    
    // Check that results contain the search term
    if (results.length > 0) {
      const hasMatch = results.some((dish) =>
        dish.name.toLowerCase().includes("salade")
      );
      expect(hasMatch).toBe(true);
    }
  });
});

describe("categories procedures", () => {
  it("should list all categories", async () => {
    const { ctx } = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const categories = await caller.categories.list();

    expect(Array.isArray(categories)).toBe(true);
    expect(categories.length).toBeGreaterThan(0);
    
    // Check structure of first category
    if (categories.length > 0) {
      const category = categories[0];
      expect(category).toHaveProperty("id");
      expect(category).toHaveProperty("name");
    }
  });
});
