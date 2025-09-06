import { Hono } from "hono";
import { z } from "zod";
import { zValidator } from "@hono/zod-validator";
import { storage } from "./storage";
import { insertProductSchema, insertContactSchema, insertUserSchema, insertCartItemSchema } from "@shared/schema";

const app = new Hono();

// Products routes
app.get("/api/products", async (c) => {
  try {
    const products = await storage.getProducts();
    return c.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return c.json({ error: "Failed to fetch products" }, 500);
  }
});

app.get("/api/products/featured", async (c) => {
  try {
    const products = await storage.getFeaturedProducts();
    return c.json(products);
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return c.json({ error: "Failed to fetch featured products" }, 500);
  }
});

app.post("/api/products", zValidator("json", insertProductSchema), async (c) => {
  try {
    const productData = c.req.valid("json");
    const product = await storage.createProduct(productData);
    return c.json(product, 201);
  } catch (error) {
    console.error("Error creating product:", error);
    return c.json({ error: "Failed to create product" }, 500);
  }
});

// Contacts routes
app.get("/api/contacts", async (c) => {
  try {
    const contacts = await storage.getContacts();
    return c.json(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return c.json({ error: "Failed to fetch contacts" }, 500);
  }
});

app.post("/api/contacts", zValidator("json", insertContactSchema), async (c) => {
  try {
    const contactData = c.req.valid("json");
    const contact = await storage.createContact(contactData);
    return c.json(contact, 201);
  } catch (error) {
    console.error("Error creating contact:", error);
    return c.json({ error: "Failed to create contact" }, 500);
  }
});

// Users routes
app.get("/api/users", async (c) => {
  try {
    const users = await storage.getUsers();
    return c.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    return c.json({ error: "Failed to fetch users" }, 500);
  }
});

app.post("/api/users", zValidator("json", insertUserSchema), async (c) => {
  try {
    const userData = c.req.valid("json");
    const user = await storage.createUser(userData);
    return c.json(user, 201);
  } catch (error) {
    console.error("Error creating user:", error);
    return c.json({ error: "Failed to create user" }, 500);
  }
});

// Cart routes
app.get("/api/cart/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const cartItems = await storage.getCartItems(userId);
    return c.json(cartItems);
  } catch (error) {
    console.error("Error fetching cart items:", error);
    return c.json({ error: "Failed to fetch cart items" }, 500);
  }
});

app.post("/api/cart", zValidator("json", insertCartItemSchema), async (c) => {
  try {
    const cartItemData = c.req.valid("json");
    const cartItem = await storage.addCartItem(cartItemData);
    return c.json(cartItem, 201);
  } catch (error) {
    console.error("Error adding cart item:", error);
    return c.json({ error: "Failed to add cart item" }, 500);
  }
});

app.delete("/api/cart/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await storage.removeCartItem(id);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error removing cart item:", error);
    return c.json({ error: "Failed to remove cart item" }, 500);
  }
});

export default app;
