import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import path from "path";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertProductSchema, 
  insertCategorySchema, 
  insertOrderSchema,
  insertFavoriteSchema,
  insertReviewSchema,
  insertInvoiceSchema,
  insertNotificationSchema,
  insertActivityLogSchema
} from "@shared/schema";
import { z } from "zod";

// Initialize Stripe only if API key is available
let stripe: Stripe | null = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-08-27.basil",
  });
} else {
  console.warn('Stripe not initialized: STRIPE_SECRET_KEY not found. Payment features will be disabled.');
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Static assets route for images
  app.use('/api/assets', express.static(path.join(import.meta.dirname, '../attached_assets')));

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Initialize data route
  app.post("/api/init-data", async (req, res) => {
    try {
      // Create categories
      const categoriesData = [
        { name: "Le Cookie du Moment", slug: "cookie-moment", description: "Notre création quotidienne unique" },
        { name: "Les Cookies Fourrés", slug: "cookies-fourres", description: "Onctueux et généreux en garniture" },
        { name: "Les Cookies Gourmets", slug: "cookies-gourmets", description: "Nos recettes d'exception" },
        { name: "Les Cookies Pizzas", slug: "cookies-pizzas", description: "Format familial pour 8 personnes" },
      ];

      for (const categoryData of categoriesData) {
        try {
          await storage.createCategory(categoryData);
        } catch (error) {
          // Category might already exist
        }
      }

      // Get categories for products
      const categories = await storage.getCategories();
      const categoryMap = categories.reduce((acc, cat) => {
        acc[cat.slug] = cat.id;
        return acc;
      }, {} as Record<string, string>);

      // Create products
      const productsData = [
        {
          name: "Noisette Gourmande",
          slug: "noisette-gourmande",
          description: "Pâte à cookie aux brisures de chocolat au lait, praliné noisette, chocolat noisette et noisettes caramélisées.",
          price: "12.90",
          categoryId: categoryMap["cookie-moment"],
          imageUrl: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine, beurre de Bretagne, œufs frais, chocolat au lait, noisettes, praliné noisette",
          allergens: ["Œufs", "Fruits à coque", "Lactose", "Gluten"],
          isFeatured: true,
          stock: 50,
        },
        {
          name: "Pistache Caramel",
          slug: "pistache-caramel",
          description: "Pâte à cookie aux brisures de pistaches concassées, pâte à tartiner pistache, caramel vanille, pistaches.",
          price: "11.90",
          categoryId: categoryMap["cookies-gourmets"],
          imageUrl: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine, beurre de Bretagne, œufs frais, pistaches, pâte à tartiner pistache, caramel vanille",
          allergens: ["Œufs", "Fruits à coque", "Lactose", "Gluten"],
          stock: 30,
        },
        {
          name: "Noix de Pécan",
          slug: "noix-de-pecan",
          description: "Pâte à cookie aux brisures de chocolat au lait, praliné noix de pécan, caramel vanille, noix de pécan caramélisées.",
          price: "10.90",
          categoryId: categoryMap["cookies-gourmets"],
          imageUrl: "https://images.unsplash.com/photo-1583743089695-4b816a340f82?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine, beurre de Bretagne, œufs frais, chocolat au lait, noix de pécan, caramel vanille",
          allergens: ["Œufs", "Fruits à coque", "Lactose", "Gluten"],
          stock: 25,
        },
        {
          name: "Tout-Choco Bueno",
          slug: "tout-choco-bueno",
          description: "L'explosion chocolatée ultime avec des morceaux de Kinder Bueno.",
          price: "13.90",
          categoryId: categoryMap["cookies-fourres"],
          imageUrl: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine, beurre de Bretagne, œufs frais, chocolat, Kinder Bueno",
          allergens: ["Œufs", "Fruits à coque", "Lactose", "Gluten"],
          stock: 20,
        },
        {
          name: "Le Classique",
          slug: "le-classique",
          description: "Pâte à cookie aux brisures de chocolat au lait et chocolat noir",
          price: "8.90",
          categoryId: categoryMap["cookies-gourmets"],
          imageUrl: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, chocolat au lait, chocolat noir, sucre non raffiné",
          allergens: ["Œufs", "Lactose"],
          stock: 50,
        },
        {
          name: "Le Bueno",
          slug: "le-bueno",
          description: "Pâte à Cookie aux brisures de chocolat au lait et noisettes entières, cœur crème 100% noisettes grillées façon bueno fait maison",
          price: "10.90",
          categoryId: categoryMap["cookies-fourres"],
          imageUrl: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, chocolat au lait, noisettes entières, crème noisettes maison",
          allergens: ["Œufs", "Fruits à coque", "Lactose"],
          stock: 30,
        },
        {
          name: "Le Double Speculoos",
          slug: "le-double-speculoos",
          description: "Pâte à cookie aux brisures de biscuits Speculoos, cœur coulant Speculoos",
          price: "9.90",
          categoryId: categoryMap["cookies-fourres"],
          imageUrl: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, biscuits Speculoos, pâte à tartiner Speculoos",
          allergens: ["Œufs", "Lactose"],
          stock: 25,
        },
        {
          name: "Le Cacahuète",
          slug: "le-cacahuete",
          description: "Pâte à cookie aux brisures de chocolat au lait, praliné cacahuètes, caramel vanille et cacahuètes caramélisées",
          price: "10.90",
          categoryId: categoryMap["cookies-gourmets"],
          imageUrl: "https://images.unsplash.com/photo-1583743089695-4b816a340f82?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, chocolat au lait, praliné cacahuètes maison, caramel vanille maison, cacahuètes caramélisées",
          allergens: ["Œufs", "Fruits à coque", "Lactose"],
          stock: 20,
        },
        {
          name: "Le Pécan-Caramel",
          slug: "le-pecan-caramel",
          description: "Pâte à cookie aux brisures de chocolat au lait, praliné Pécan, caramel vanille et noix de pécan caramélisées",
          price: "24.90",
          categoryId: categoryMap["cookies-pizzas"],
          imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, chocolat au lait, praliné pécan maison, caramel vanille maison, noix de pécan caramélisées",
          allergens: ["Œufs", "Fruits à coque", "Lactose"],
          stock: 15,
        },
        {
          name: "Le Pistache-Caramel",
          slug: "le-pistache-caramel",
          description: "Pâte à Cookie aux brisures de pistaches, crème de Pistache maison, caramel vanille et pistaches entières",
          price: "12.90",
          categoryId: categoryMap["cookies-gourmets"],
          imageUrl: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, pistaches, crème pistache maison, caramel vanille maison, pistaches entières",
          allergens: ["Œufs", "Fruits à coque", "Lactose"],
          stock: 25,
        },
        {
          name: "Le Tout-Choco",
          slug: "le-tout-choco",
          description: "Pâte à cookie au cacao aux brisures de chocolat noir, crème 100% noisettes grillées façon bueno signée MS Gourmets, noisettes caramélisées et fleur de sel",
          price: "11.90",
          categoryId: categoryMap["cookies-gourmets"],
          imageUrl: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, cacao, chocolat noir, crème noisettes maison, noisettes caramélisées, fleur de sel",
          allergens: ["Œufs", "Fruits à coque", "Lactose"],
          stock: 30,
        },
        {
          name: "Le Noisette",
          slug: "le-noisette",
          description: "Pâte à cookie aux brisures de chocolat au lait, praliné noisette, gianduja maison et noisettes caramélisées, fleur de sel",
          price: "10.90",
          categoryId: categoryMap["cookies-gourmets"],
          imageUrl: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, chocolat au lait, praliné noisette maison, gianduja maison, noisettes caramélisées, fleur de sel",
          allergens: ["Œufs", "Fruits à coque", "Lactose"],
          stock: 25,
        },
        {
          name: "Cookie-Pizza Speculoos",
          slug: "cookie-pizza-speculoos",
          description: "Pâtes à Cookie aux brisures de biscuit Speculoos et pâte à tartiner Speculoos",
          price: "22.90",
          categoryId: categoryMap["cookies-pizzas"],
          imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, biscuits Speculoos, pâte à tartiner Speculoos",
          allergens: ["Œufs", "Lactose"],
          stock: 12,
        },
        {
          name: "Cookie Pizza Le Pistache-Caramel",
          slug: "cookie-pizza-pistache-caramel",
          description: "Pâte à cookie aux brisures de Pistaches, crème de Pistache maison, caramel vanille, et Pistaches entières",
          price: "26.90",
          categoryId: categoryMap["cookies-pizzas"],
          imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          ingredients: "Farine sans gluten, beurre AOP, œufs frais, pistaches, crème pistache maison, caramel vanille maison, pistaches entières",
          allergens: ["Œufs", "Fruits à coque", "Lactose"],
          stock: 10,
        },
      ];

      for (const productData of productsData) {
        try {
          await storage.createProduct(productData);
        } catch (error) {
          // Product might already exist
        }
      }

      res.json({ message: "Data initialized successfully" });
    } catch (error) {
      console.error("Error initializing data:", error);
      res.status(500).json({ message: "Error initializing data" });
    }
  });

  // Public API routes
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Error fetching categories" });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const { categoryId } = req.query;
      let products;
      
      if (categoryId) {
        products = await storage.getProductsByCategory(categoryId as string);
      } else {
        products = await storage.getProducts();
      }
      
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Error fetching products" });
    }
  });

  app.get("/api/products/featured", async (req, res) => {
    try {
      const product = await storage.getFeaturedProduct();
      res.json(product);
    } catch (error) {
      console.error("Error fetching featured product:", error);
      res.status(500).json({ message: "Error fetching featured product" });
    }
  });

  app.get("/api/products/:slug", async (req, res) => {
    try {
      const product = await storage.getProductBySlug(req.params.slug);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Error fetching product" });
    }
  });

  // Protected routes - Cart
  app.get("/api/cart", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cartItems = await storage.getCartItems(userId);
      res.json(cartItems);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ message: "Error fetching cart" });
    }
  });

  app.post("/api/cart", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { productId, quantity } = req.body;
      
      const cartItem = await storage.addToCart({
        userId,
        productId,
        quantity: quantity || 1,
      });
      
      res.json(cartItem);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(500).json({ message: "Error adding to cart" });
    }
  });

  app.put("/api/cart/:productId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { productId } = req.params;
      const { quantity } = req.body;
      
      await storage.updateCartItemQuantity(userId, productId, quantity);
      res.json({ message: "Cart updated successfully" });
    } catch (error) {
      console.error("Error updating cart:", error);
      res.status(500).json({ message: "Error updating cart" });
    }
  });

  app.delete("/api/cart/:productId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { productId } = req.params;
      
      await storage.removeFromCart(userId, productId);
      res.json({ message: "Item removed from cart" });
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ message: "Error removing from cart" });
    }
  });

  // Protected routes - Orders
  app.get("/api/orders", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orders = await storage.getUserOrders(userId);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Error fetching orders" });
    }
  });

  app.post("/api/orders", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const orderData = insertOrderSchema.parse({ ...req.body, userId });
      
      const order = await storage.createOrder(orderData);
      
      // Add order items from cart
      const cartItems = await storage.getCartItems(userId);
      for (const item of cartItems) {
        // Get product details for pricing
        const product = await storage.getProduct(item.productId!);
        if (product) {
          await storage.addOrderItem({
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: product.price,
            totalPrice: (parseFloat(product.price) * item.quantity).toString(),
          });
        }
      }
      
      // Clear cart after creating order
      await storage.clearCart(userId);
      
      res.json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ message: "Error creating order" });
    }
  });

  // Stripe payment routes
  app.post("/api/create-payment-intent", isAuthenticated, async (req: any, res) => {
    try {
      if (!stripe) {
        return res.status(503).json({ message: "Payment processing not available" });
      }
      
      const { amount, orderId } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "eur",
        metadata: {
          orderId: orderId || "",
        },
      });
      
      // Update order with payment intent ID if orderId provided
      if (orderId) {
        await storage.updateOrderPayment(orderId, paymentIntent.id, "pending");
      }
      
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Error creating payment intent:", error);
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  app.post("/api/webhook/stripe", express.raw({ type: "application/json" }), async (req, res) => {
    if (!stripe) {
      return res.status(503).json({ message: "Stripe not configured" });
    }
    
    const sig = req.headers["stripe-signature"];
    let event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig as string, process.env.STRIPE_WEBHOOK_SECRET!);
    } catch (err: any) {
      console.error("Webhook signature verification failed:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "payment_intent.succeeded") {
      const paymentIntent = event.data.object;
      const orderId = paymentIntent.metadata.orderId;
      
      if (orderId) {
        await storage.updateOrderPayment(orderId, paymentIntent.id, "succeeded");
      }
    }

    res.json({ received: true });
  });

  // Contact form
  app.post("/api/contact", async (req, res) => {
    try {
      const { firstName, lastName, email, subject, message } = req.body;
      
      // In a real app, you'd send an email or store the contact form submission
      console.log("Contact form submission:", { firstName, lastName, email, subject, message });
      
      res.json({ message: "Message envoyé avec succès" });
    } catch (error) {
      console.error("Error processing contact form:", error);
      res.status(500).json({ message: "Erreur lors de l'envoi du message" });
    }
  });

  // Favorites routes
  app.get("/api/favorites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const favorites = await storage.getUserFavorites(userId);
      res.json(favorites);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ message: "Error fetching favorites" });
    }
  });

  app.post("/api/favorites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { productId } = req.body;
      
      const favorite = await storage.addToFavorites({
        userId,
        productId,
      });
      
      res.json(favorite);
    } catch (error) {
      console.error("Error adding to favorites:", error);
      res.status(500).json({ message: "Error adding to favorites" });
    }
  });

  app.delete("/api/favorites/:productId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { productId } = req.params;
      
      await storage.removeFromFavorites(userId, productId);
      res.json({ message: "Removed from favorites" });
    } catch (error) {
      console.error("Error removing from favorites:", error);
      res.status(500).json({ message: "Error removing from favorites" });
    }
  });

  app.get("/api/favorites/:productId/check", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { productId } = req.params;
      
      const isFavorite = await storage.isProductFavorite(userId, productId);
      res.json({ isFavorite });
    } catch (error) {
      console.error("Error checking favorite:", error);
      res.status(500).json({ message: "Error checking favorite" });
    }
  });

  // Reviews routes
  app.get("/api/products/:productId/reviews", async (req, res) => {
    try {
      const { productId } = req.params;
      const reviews = await storage.getProductReviews(productId, true); // Only approved reviews
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Error fetching reviews" });
    }
  });

  app.get("/api/reviews", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const reviews = await storage.getUserReviews(userId);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching user reviews:", error);
      res.status(500).json({ message: "Error fetching user reviews" });
    }
  });

  app.post("/api/reviews", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const reviewData = insertReviewSchema.parse({ ...req.body, userId });
      
      const review = await storage.createReview(reviewData);
      
      // Log activity for admin
      await storage.logActivity({
        adminId: userId,
        action: "create",
        targetType: "review",
        targetId: review.id,
        details: { productId: reviewData.productId, rating: reviewData.rating },
      });
      
      res.json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(500).json({ message: "Error creating review" });
    }
  });

  // Invoices routes
  app.get("/api/invoices", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const invoices = await storage.getUserInvoices(userId);
      res.json(invoices);
    } catch (error) {
      console.error("Error fetching invoices:", error);
      res.status(500).json({ message: "Error fetching invoices" });
    }
  });

  app.get("/api/invoices/:orderId/order", isAuthenticated, async (req: any, res) => {
    try {
      const { orderId } = req.params;
      const invoice = await storage.getInvoiceByOrderId(orderId);
      res.json(invoice);
    } catch (error) {
      console.error("Error fetching invoice by order:", error);
      res.status(500).json({ message: "Error fetching invoice" });
    }
  });

  // Notifications routes
  app.get("/api/notifications", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const notifications = await storage.getUserNotifications(userId);
      res.json(notifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      res.status(500).json({ message: "Error fetching notifications" });
    }
  });

  app.get("/api/notifications/unread-count", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const count = await storage.getUnreadNotificationCount(userId);
      res.json({ count });
    } catch (error) {
      console.error("Error fetching notification count:", error);
      res.status(500).json({ message: "Error fetching notification count" });
    }
  });

  app.post("/api/notifications/:id/read", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.markNotificationRead(id);
      res.json({ message: "Notification marked as read" });
    } catch (error) {
      console.error("Error marking notification read:", error);
      res.status(500).json({ message: "Error marking notification read" });
    }
  });

  app.post("/api/notifications/read-all", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.markAllNotificationsRead(userId);
      res.json({ message: "All notifications marked as read" });
    } catch (error) {
      console.error("Error marking all notifications read:", error);
      res.status(500).json({ message: "Error marking all notifications read" });
    }
  });

  // Admin middleware - check if user has admin role
  const isAdmin = async (req: any, res: any, next: any) => {
    try {
      const user = await storage.getUser(req.user.claims.sub);
      if (!user || user.role !== "admin") {
        return res.status(403).json({ message: "Admin access required" });
      }
      next();
    } catch (error) {
      res.status(500).json({ message: "Error checking admin status" });
    }
  };

  // Admin routes
  app.get("/api/admin/dashboard-stats", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const orders = await storage.getAllOrders();
      const pendingReviews = await storage.getPendingReviews();
      const invoices = await storage.getAllInvoices();
      
      const stats = {
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => o.status === "pending").length,
        totalRevenue: orders
          .filter(o => o.paymentStatus === "succeeded")
          .reduce((sum, order) => sum + parseFloat(order.total), 0),
        pendingReviews: pendingReviews.length,
        unpaidInvoices: invoices.filter(i => i.status !== "paid").length,
      };
      
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin dashboard stats:", error);
      res.status(500).json({ message: "Error fetching dashboard stats" });
    }
  });

  app.get("/api/admin/orders", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { status, startDate, endDate } = req.query;
      let orders;
      
      if (status || startDate || endDate) {
        orders = await storage.getOrdersWithFilters(
          status as string,
          startDate ? new Date(startDate as string) : undefined,
          endDate ? new Date(endDate as string) : undefined
        );
      } else {
        orders = await storage.getAllOrders();
      }
      
      res.json(orders);
    } catch (error) {
      console.error("Error fetching admin orders:", error);
      res.status(500).json({ message: "Error fetching orders" });
    }
  });

  app.put("/api/admin/orders/:id/status", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const adminId = req.user.claims.sub;
      
      const order = await storage.updateOrderStatus(id, status);
      
      // Create notification for customer
      await storage.createNotification({
        userId: order.userId!,
        type: "order_status",
        title: "Mise à jour de commande",
        message: `Votre commande #${order.id.slice(-8)} est maintenant ${status === "delivered" ? "livrée" : status === "confirmed" ? "confirmée" : status}`,
        relatedId: order.id,
        relatedType: "order",
      });
      
      // Log admin activity
      await storage.logActivity({
        adminId,
        action: "update",
        targetType: "order",
        targetId: id,
        details: { newStatus: status },
      });
      
      res.json(order);
    } catch (error) {
      console.error("Error updating order status:", error);
      res.status(500).json({ message: "Error updating order status" });
    }
  });

  app.get("/api/admin/reviews/pending", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const reviews = await storage.getPendingReviews();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching pending reviews:", error);
      res.status(500).json({ message: "Error fetching pending reviews" });
    }
  });

  app.post("/api/admin/reviews/:id/moderate", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { approved } = req.body;
      const adminId = req.user.claims.sub;
      
      const review = await storage.moderateReview(id, approved, adminId);
      
      // Log activity
      await storage.logActivity({
        adminId,
        action: approved ? "approve" : "reject",
        targetType: "review",
        targetId: id,
        details: { approved },
      });
      
      res.json(review);
    } catch (error) {
      console.error("Error moderating review:", error);
      res.status(500).json({ message: "Error moderating review" });
    }
  });

  app.get("/api/admin/invoices", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const invoices = await storage.getAllInvoices();
      res.json(invoices);
    } catch (error) {
      console.error("Error fetching admin invoices:", error);
      res.status(500).json({ message: "Error fetching invoices" });
    }
  });

  app.get("/api/admin/activity-logs", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { limit } = req.query;
      const logs = await storage.getActivityLogs(limit ? parseInt(limit as string) : 100);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching activity logs:", error);
      res.status(500).json({ message: "Error fetching activity logs" });
    }
  });

  // Admin stats for dashboard
  app.get("/api/admin/stats", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ message: "Error fetching admin stats" });
    }
  });

  // Get all users for admin
  app.get("/api/admin/users", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching all users:", error);
      res.status(500).json({ message: "Error fetching users" });
    }
  });

  // Update user role
  app.patch("/api/admin/users/:id/role", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const adminId = req.user.claims.sub;
      
      const user = await storage.updateUserRole(id, role);
      
      // Log activity
      await storage.logActivity({
        adminId,
        action: "update_role",
        targetType: "user",
        targetId: id,
        details: { newRole: role },
      });
      
      res.json(user);
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ message: "Error updating user role" });
    }
  });

  // Get all reviews for admin
  app.get("/api/admin/reviews", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const reviews = await storage.getAllReviewsForAdmin();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching all reviews:", error);
      res.status(500).json({ message: "Error fetching reviews" });
    }
  });

  // Approve review
  app.post("/api/admin/reviews/:id/approve", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const adminId = req.user.claims.sub;
      
      const review = await storage.moderateReview(id, true, adminId);
      
      // Log activity
      await storage.logActivity({
        adminId,
        action: "approve",
        targetType: "review",
        targetId: id,
        details: { approved: true },
      });
      
      res.json(review);
    } catch (error) {
      console.error("Error approving review:", error);
      res.status(500).json({ message: "Error approving review" });
    }
  });

  // Reject review
  app.post("/api/admin/reviews/:id/reject", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const adminId = req.user.claims.sub;
      
      const review = await storage.moderateReview(id, false, adminId);
      
      // Log activity
      await storage.logActivity({
        adminId,
        action: "reject",
        targetType: "review",
        targetId: id,
        details: { approved: false },
      });
      
      res.json(review);
    } catch (error) {
      console.error("Error rejecting review:", error);
      res.status(500).json({ message: "Error rejecting review" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
