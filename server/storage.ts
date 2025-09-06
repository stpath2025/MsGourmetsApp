import type { Product, InsertProduct, Contact, InsertContact, User, InsertUser, CartItem, InsertCartItem } from "@shared/schema";

interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  // Contacts
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;

  // Users
  getUsers(): Promise<User[]>;
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | null>;

  // Cart Items
  getCartItems(userId: string): Promise<CartItem[]>;
  addCartItem(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, cartItem: Partial<InsertCartItem>): Promise<CartItem>;
  removeCartItem(id: string): Promise<void>;
}

class MemStorage implements IStorage {
  private products: Product[] = [
    {
      id: "1",
      name: "Cookies Chocolat Traditionnel",
      description: "Notre recette classique avec de vrais morceaux de chocolat belge et une pointe de fleur de sel.",
      shortDescription: "Notre recette classique avec de vrais morceaux de chocolat belge",
      price: "12.90",
      imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      category: "chocolate",
      inStock: true,
      featured: true,
      createdAt: new Date(),
    },
    {
      id: "2",
      name: "Cookies Avoine & Cranberries",
      description: "Un mélange gourmand d'avoine, cranberries séchées et amandes pour une texture irrésistible.",
      shortDescription: "Un mélange gourmand d'avoine, cranberries séchées et amandes",
      price: "14.50",
      imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      category: "healthy",
      inStock: true,
      featured: true,
      createdAt: new Date(),
    },
    {
      id: "3",
      name: "Cookies Double Chocolat",
      description: "Pour les vrais amateurs : pâte au cacao et éclats de chocolat blanc et noir.",
      shortDescription: "Pour les vrais amateurs : pâte au cacao et éclats de chocolat",
      price: "15.90",
      imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      category: "premium",
      inStock: true,
      featured: true,
      createdAt: new Date(),
    }
  ];
  
  private contacts: Contact[] = [];
  private users: User[] = [];
  private cartItems: CartItem[] = [];

  // Products
  async getProducts(): Promise<Product[]> {
    return this.products;
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return this.products.filter(product => product.featured);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const newProduct: Product = {
      id: Math.random().toString(36).substr(2, 9),
      ...product,
      shortDescription: product.shortDescription || null,
      inStock: product.inStock ?? true,
      featured: product.featured ?? false,
      createdAt: new Date(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product> {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) throw new Error("Product not found");
    
    this.products[index] = { ...this.products[index], ...product };
    return this.products[index];
  }

  async deleteProduct(id: string): Promise<void> {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) throw new Error("Product not found");
    this.products.splice(index, 1);
  }

  // Contacts
  async getContacts(): Promise<Contact[]> {
    return this.contacts;
  }

  async createContact(contact: InsertContact): Promise<Contact> {
    const newContact: Contact = {
      id: Math.random().toString(36).substr(2, 9),
      ...contact,
      createdAt: new Date(),
    };
    this.contacts.push(newContact);
    return newContact;
  }

  // Users
  async getUsers(): Promise<User[]> {
    return this.users;
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      ...user,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.users.find(user => user.email === email) || null;
  }

  // Cart Items
  async getCartItems(userId: string): Promise<CartItem[]> {
    return this.cartItems.filter(item => item.userId === userId);
  }

  async addCartItem(cartItem: InsertCartItem): Promise<CartItem> {
    const newCartItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      ...cartItem,
      userId: cartItem.userId || null,
      quantity: cartItem.quantity || 1,
      createdAt: new Date(),
    };
    this.cartItems.push(newCartItem);
    return newCartItem;
  }

  async updateCartItem(id: string, cartItem: Partial<InsertCartItem>): Promise<CartItem> {
    const index = this.cartItems.findIndex(item => item.id === id);
    if (index === -1) throw new Error("Cart item not found");
    
    this.cartItems[index] = { ...this.cartItems[index], ...cartItem };
    return this.cartItems[index];
  }

  async removeCartItem(id: string): Promise<void> {
    const index = this.cartItems.findIndex(item => item.id === id);
    if (index === -1) throw new Error("Cart item not found");
    this.cartItems.splice(index, 1);
  }
}

export const storage: IStorage = new MemStorage();
