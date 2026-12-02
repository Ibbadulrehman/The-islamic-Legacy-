import fs from 'fs';
import path from 'path';
import { Category, Product, Coupon, StoreSettings, Order, Review } from '@/types';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_COUPONS,
  INITIAL_SETTINGS,
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
} from '@/data/initialData';
import { firestore } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

interface DatabaseSchema {
  categories: Category[];
  products: Product[];
  coupons: Coupon[];
  settings: StoreSettings;
  orders: Order[];
  reviews: Review[];
}

const DB_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'db.json');

// In-memory cache for fast access and fallback
let memoryDb: DatabaseSchema | null = null;

function getInitialData(): DatabaseSchema {
  return {
    categories: [...INITIAL_CATEGORIES],
    products: [...INITIAL_PRODUCTS],
    coupons: [...INITIAL_COUPONS],
    settings: { ...INITIAL_SETTINGS },
    orders: [...INITIAL_ORDERS],
    reviews: [...INITIAL_REVIEWS],
  };
}

export function readDb(): DatabaseSchema {
  try {
    if (fs.existsSync(DB_FILE_PATH)) {
      const content = fs.readFileSync(DB_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(content);
      // Ensure all keys exist
      return {
        categories: parsed.categories || INITIAL_CATEGORIES,
        products: parsed.products || INITIAL_PRODUCTS,
        coupons: parsed.coupons || INITIAL_COUPONS,
        settings: parsed.settings || INITIAL_SETTINGS,
        orders: parsed.orders || INITIAL_ORDERS,
        reviews: parsed.reviews || INITIAL_REVIEWS,
      };
    }
  } catch (err) {
    console.warn('Could not read db.json, falling back to initial data:', err);
  }

  if (memoryDb) {
    return memoryDb;
  }

  const initial = getInitialData();
  memoryDb = initial;
  writeDb(initial);
  return memoryDb;
}

export function writeDb(data: DatabaseSchema): boolean {
  memoryDb = data;
  try {
    const dir = path.dirname(DB_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Failed to write db.json:', err);
    return false;
  }
}

// ----------------- Category Operations -----------------
export async function getCategories(): Promise<Category[]> {
  const db = readDb();
  return db.categories.sort((a, b) => (a.order || 0) - (b.order || 0));
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const db = readDb();
  return db.categories.find((c) => c.slug === slug) || null;
}

export async function saveCategory(category: Category): Promise<Category> {
  const db = readDb();
  const index = db.categories.findIndex((c) => c.id === category.id);
  if (index >= 0) {
    db.categories[index] = { ...category };
  } else {
    db.categories.push(category);
  }
  writeDb(db);
  if (firestore) {
    try {
      setDoc(doc(firestore, 'categories', category.id), category).catch(() => {});
    } catch (_) {}
  }
  return category;
}

export async function deleteCategory(id: string): Promise<boolean> {
  const db = readDb();
  const initialLen = db.categories.length;
  db.categories = db.categories.filter((c) => c.id !== id);
  if (db.categories.length !== initialLen) {
    writeDb(db);
    return true;
  }
  return false;
}

// ----------------- Product Operations -----------------
export async function getProducts(options?: {
  categoryId?: string;
  categorySlug?: string;
  featured?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  search?: string;
  status?: 'published' | 'draft' | 'all';
}): Promise<Product[]> {
  const db = readDb();
  let list = [...db.products];

  // Default to published only unless explicitly requested
  if (options?.status !== 'all') {
    const requiredStatus = options?.status || 'published';
    list = list.filter((p) => p.status === requiredStatus);
  }

  if (options?.categoryId) {
    list = list.filter((p) => p.categoryId === options.categoryId);
  }

  if (options?.categorySlug) {
    const cat = db.categories.find((c) => c.slug === options.categorySlug);
    if (cat) {
      list = list.filter((p) => p.categoryId === cat.id);
    }
  }

  if (options?.featured !== undefined) {
    list = list.filter((p) => p.featured === options.featured);
  }

  if (options?.bestseller !== undefined) {
    list = list.filter((p) => p.bestseller === options.bestseller);
  }

  if (options?.newArrival !== undefined) {
    list = list.filter((p) => p.newArrival === options.newArrival);
  }

  if (options?.search) {
    const q = options.search.toLowerCase().trim();
    list = list.filter((p) => {
      const inName = p.name.toLowerCase().includes(q);
      const inDesc = p.description.toLowerCase().includes(q);
      const inCat = p.categoryName?.toLowerCase().includes(q);
      const inSku = p.sku.toLowerCase().includes(q);
      const inKeywords = p.searchKeywords?.some((k) => k.toLowerCase().includes(q));
      return inName || inDesc || inCat || inSku || inKeywords;
    });
  }

  return list;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const db = readDb();
  return db.products.find((p) => p.slug === slug) || null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const db = readDb();
  return db.products.find((p) => p.id === id) || null;
}

export async function saveProduct(product: Product): Promise<Product> {
  const db = readDb();
  // Ensure category name is updated if categoryId is set
  const cat = db.categories.find((c) => c.id === product.categoryId);
  if (cat) {
    product.categoryName = cat.name;
  }

  const index = db.products.findIndex((p) => p.id === product.id);
  if (index >= 0) {
    db.products[index] = { ...product, updatedAt: new Date().toISOString() };
  } else {
    db.products.push({
      ...product,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
  writeDb(db);
  if (firestore) {
    try {
      setDoc(doc(firestore, 'products', product.id), product).catch(() => {});
    } catch (_) {}
  }
  return product;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const db = readDb();
  const initialLen = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);
  if (db.products.length !== initialLen) {
    writeDb(db);
    return true;
  }
  return false;
}

// ----------------- Coupon Operations -----------------
export async function getCoupons(): Promise<Coupon[]> {
  const db = readDb();
  return db.coupons;
}

export async function getCouponByCode(code: string): Promise<Coupon | null> {
  const db = readDb();
  const normalized = code.trim().toUpperCase();
  return db.coupons.find((c) => c.code.toUpperCase() === normalized) || null;
}

export async function saveCoupon(coupon: Coupon): Promise<Coupon> {
  const db = readDb();
  coupon.code = coupon.code.trim().toUpperCase();
  const index = db.coupons.findIndex((c) => c.id === coupon.id || c.code === coupon.code);
  if (index >= 0) {
    db.coupons[index] = { ...coupon };
  } else {
    db.coupons.push(coupon);
  }
  writeDb(db);
  if (firestore) {
    try {
      setDoc(doc(firestore, 'coupons', coupon.code), coupon).catch(() => {});
    } catch (_) {}
  }
  return coupon;
}

export async function deleteCoupon(id: string): Promise<boolean> {
  const db = readDb();
  const initialLen = db.coupons.length;
  db.coupons = db.coupons.filter((c) => c.id !== id);
  if (db.coupons.length !== initialLen) {
    writeDb(db);
    return true;
  }
  return false;
}

export async function incrementCouponUsage(code: string): Promise<void> {
  const db = readDb();
  const normalized = code.trim().toUpperCase();
  const coupon = db.coupons.find((c) => c.code.toUpperCase() === normalized);
  if (coupon) {
    coupon.usedCount = (coupon.usedCount || 0) + 1;
    writeDb(db);
  }
}

// ----------------- Order Operations -----------------
export async function getOrders(): Promise<Order[]> {
  const db = readDb();
  return [...db.orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getOrderById(id: string): Promise<Order | null> {
  const db = readDb();
  return db.orders.find((o) => o.id === id) || null;
}

export async function getOrderByNumber(orderNumber: string): Promise<Order | null> {
  const db = readDb();
  return db.orders.find((o) => o.orderNumber === orderNumber) || null;
}

export async function createOrder(order: Order): Promise<Order> {
  const db = readDb();
  db.orders.unshift(order);

  // Decrement stock for ordered items
  for (const item of order.items) {
    const product = db.products.find((p) => p.id === item.productId);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
    }
  }

  // Increment coupon usage if used
  if (order.couponCode) {
    const normalized = order.couponCode.trim().toUpperCase();
    const coupon = db.coupons.find((c) => c.code.toUpperCase() === normalized);
    if (coupon) {
      coupon.usedCount = (coupon.usedCount || 0) + 1;
    }
  }

  writeDb(db);
  if (firestore) {
    try {
      setDoc(doc(firestore, 'orders', order.id), order).catch(() => {});
    } catch (_) {}
  }
  return order;
}

export async function updateOrderStatus(
  id: string,
  orderStatus: Order['orderStatus'],
  paymentStatus?: Order['paymentStatus']
): Promise<Order | null> {
  const db = readDb();
  const order = db.orders.find((o) => o.id === id);
  if (order) {
    order.orderStatus = orderStatus;
    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
    }
    writeDb(db);
    return order;
  }
  return null;
}

export async function deleteOrder(id: string): Promise<boolean> {
  const db = readDb();
  const initialLen = db.orders.length;
  db.orders = db.orders.filter((o) => o.id !== id);
  if (db.orders.length !== initialLen) {
    writeDb(db);
    return true;
  }
  return false;
}

// ----------------- Settings Operations -----------------
export async function getSettings(): Promise<StoreSettings> {
  const db = readDb();
  return db.settings;
}

export async function updateSettings(settings: Partial<StoreSettings>): Promise<StoreSettings> {
  const db = readDb();
  db.settings = { ...db.settings, ...settings };
  writeDb(db);
  if (firestore) {
    try {
      setDoc(doc(firestore, 'settings', 'store'), db.settings).catch(() => {});
    } catch (_) {}
  }
  return db.settings;
}

// ----------------- Review Operations -----------------
export async function getReviews(options?: {
  productId?: string;
  status?: 'approved' | 'pending' | 'hidden' | 'all';
}): Promise<Review[]> {
  const db = readDb();
  let list = [...(db.reviews || [])];

  if (options?.status !== 'all') {
    const requiredStatus = options?.status || 'approved';
    list = list.filter((r) => r.status === requiredStatus);
  }

  if (options?.productId) {
    list = list.filter((r) => r.productId === options.productId);
  }

  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function saveReview(review: Review): Promise<Review> {
  const db = readDb();
  if (!db.reviews) db.reviews = [];
  const index = db.reviews.findIndex((r) => r.id === review.id);
  if (index >= 0) {
    db.reviews[index] = { ...review };
  } else {
    db.reviews.unshift(review);
  }
  writeDb(db);
  if (firestore) {
    try {
      setDoc(doc(firestore, 'reviews', review.id), review).catch(() => {});
    } catch (_) {}
  }
  return review;
}

export async function deleteReview(id: string): Promise<boolean> {
  const db = readDb();
  if (!db.reviews) return false;
  const initialLen = db.reviews.length;
  db.reviews = db.reviews.filter((r) => r.id !== id);
  if (db.reviews.length !== initialLen) {
    writeDb(db);
    return true;
  }
  return false;
}
