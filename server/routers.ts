import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Categories router
  categories: router({
    list: publicProcedure.query(async () => {
      return await db.getAllCategories();
    }),
  }),

  // Dishes router
  dishes: router({
    list: publicProcedure.query(async () => {
      return await db.getAllDishes();
    }),
    
    byId: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getDishById(input.id);
      }),
    
    byCategory: publicProcedure
      .input(z.object({ categoryId: z.number() }))
      .query(async ({ input }) => {
        return await db.getDishesByCategory(input.categoryId);
      }),
    
    popular: publicProcedure.query(async () => {
      return await db.getPopularDishes();
    }),
    
    search: publicProcedure
      .input(z.object({ query: z.string() }))
      .query(async ({ input }) => {
        return await db.searchDishes(input.query);
      }),
  }),

  // Cart router
  cart: router({
    items: protectedProcedure.query(async ({ ctx }) => {
      return await db.getCartItems(ctx.user.id);
    }),
    
    add: protectedProcedure
      .input(z.object({ 
        dishId: z.number(),
        quantity: z.number().default(1)
      }))
      .mutation(async ({ ctx, input }) => {
        return await db.addToCart(ctx.user.id, input.dishId, input.quantity);
      }),
    
    updateQuantity: protectedProcedure
      .input(z.object({ 
        cartItemId: z.number(),
        quantity: z.number()
      }))
      .mutation(async ({ input }) => {
        await db.updateCartItemQuantity(input.cartItemId, input.quantity);
        return { success: true };
      }),
    
    remove: protectedProcedure
      .input(z.object({ cartItemId: z.number() }))
      .mutation(async ({ input }) => {
        await db.removeFromCart(input.cartItemId);
        return { success: true };
      }),
    
    clear: protectedProcedure.mutation(async ({ ctx }) => {
      await db.clearCart(ctx.user.id);
      return { success: true };
    }),
  }),

  // Favorites router
  favorites: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await db.getFavorites(ctx.user.id);
    }),
    
    add: protectedProcedure
      .input(z.object({ dishId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.addToFavorites(ctx.user.id, input.dishId);
        return { success: true };
      }),
    
    remove: protectedProcedure
      .input(z.object({ favoriteId: z.number() }))
      .mutation(async ({ input }) => {
        await db.removeFromFavorites(input.favoriteId);
        return { success: true };
      }),
    
    isFavorite: protectedProcedure
      .input(z.object({ dishId: z.number() }))
      .query(async ({ ctx, input }) => {
        return await db.isFavorite(ctx.user.id, input.dishId);
      }),
  }),

  // Orders router
  orders: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserOrders(ctx.user.id);
    }),
    
    byId: protectedProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ input }) => {
        return await db.getOrderById(input.orderId);
      }),
    
    items: protectedProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ input }) => {
        return await db.getOrderItems(input.orderId);
      }),
    
    create: protectedProcedure
      .input(z.object({ 
        totalAmount: z.number(),
        deliveryAddress: z.string(),
        items: z.array(z.object({
          dishId: z.number(),
          dishName: z.string(),
          dishPrice: z.number(),
          quantity: z.number(),
        }))
      }))
      .mutation(async ({ ctx, input }) => {
        const orderId = await db.createOrder(ctx.user.id, input.totalAmount, input.deliveryAddress);
        if (orderId) {
          for (const item of input.items) {
            await db.addOrderItem(orderId, item.dishId, item.dishName, item.dishPrice, item.quantity);
          }
          // Clear cart after order
          await db.clearCart(ctx.user.id);
        }
        return { orderId };
      }),
  }),

  // User balance router
  balance: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserBalance(ctx.user.id);
    }),
    
    update: protectedProcedure
      .input(z.object({ amount: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.updateUserBalance(ctx.user.id, input.amount);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
