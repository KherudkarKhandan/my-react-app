import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const ADMIN_EMAIL = "kherudkarshubham27@gmail.com";

export const list = query({
  handler: async (ctx) => {
    const items = await ctx.db.query("shopItems").collect();
    return Promise.all(
      items.map(async (item) => {
        const url = item.storageId ? await ctx.storage.getUrl(item.storageId) : null;
        return { ...item, url };
      })
    );
  },
});

export const deleteItem = mutation({
  args: { id: v.id("shopItems") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity || identity.email !== ADMIN_EMAIL) {
      throw new Error("You are not authorized to delete shop items.");
    }
    const item = await ctx.db.get(args.id);
    if (item?.storageId) {
      await ctx.storage.delete(item.storageId);
    }
    await ctx.db.delete(args.id);
    return { success: true };
  },
});

export const generateUploadUrl = mutation(async (ctx) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity || identity.email !== ADMIN_EMAIL) {
    throw new Error("You are not authorized to perform this action.");
  }
  return await ctx.storage.generateUploadUrl();
});

export const addItem = mutation({
  args: {
    name: v.string(),
    type: v.union(v.literal("AVATAR"), v.literal("THEME")),
    price: v.number(),
    storageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity || identity.email !== ADMIN_EMAIL) {
      throw new Error("You are not authorized to add shop items.");
    }

    const itemId = `${args.type.toLowerCase()}_${args.name.toLowerCase().replace(/\s+/g, '_')}_${Date.now()}`;

    await ctx.db.insert("shopItems", {
      itemId,
      name: args.name,
      type: args.type,
      price: args.price,
      storageId: args.storageId,
    });

    return { success: true };
  },
});
