'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product, CartItem, Coupon } from '@/types';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  appliedCoupon: Coupon | null;
  discountAmount: number;
  shippingFee: number;
  finalTotal: number;
  freeShippingThreshold: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  applyCouponCode: (code: string) => Promise<{ success: boolean; message: string }>;
  removeCouponCode: () => void;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'the_islamic_legacy_cart';
const COUPON_STORAGE_KEY = 'the_islamic_legacy_coupon';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Settings defaults
  const flatShippingRate = 250;
  const freeShippingThreshold = 3500;

  // Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
      const savedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
      if (savedCoupon) {
        setAppliedCoupon(JSON.parse(savedCoupon));
      }
    } catch (err) {
      console.error('Error hydrating cart from localStorage:', err);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.error('Error saving cart to localStorage:', err);
    }
  }, [items, isInitialized]);

  // Save coupon to localStorage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      if (appliedCoupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch (err) {
      console.error('Error saving coupon to localStorage:', err);
    }
  }, [appliedCoupon, isInitialized]);

  const addItem = (product: Product, quantity = 1) => {
    if (quantity <= 0) return;
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        // Check stock availability
        const cappedQty = product.stock > 0 ? Math.min(newQty, product.stock) : newQty;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: cappedQty,
        };
        return updated;
      }
      return [...prev, { product, quantity: Math.min(quantity, Math.max(1, product.stock)) }];
    });
    setIsCartDrawerOpen(true);
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          const maxStock = item.product.stock > 0 ? item.product.stock : 999;
          return {
            ...item,
            quantity: Math.min(quantity, maxStock),
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  // Subtotal calculation
  const subtotal = items.reduce((acc, item) => {
    const itemPrice = item.product.salePrice ?? item.product.price;
    return acc + itemPrice * item.quantity;
  }, 0);

  // Discount calculation
  const discountAmount = appliedCoupon
    ? Math.round((subtotal * appliedCoupon.discountPercent) / 100)
    : 0;

  // Shipping fee calculation
  const shippingFee = subtotal >= freeShippingThreshold || items.length === 0 ? 0 : flatShippingRate;

  // Final total
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  // Server-side coupon validation
  const applyCouponCode = async (code: string): Promise<{ success: boolean; message: string }> => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      return { success: false, message: 'Please enter a coupon code.' };
    }

    try {
      const response = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: trimmed, subtotal }),
      });

      const data = await response.json();

      if (!response.ok || !data.valid) {
        return {
          success: false,
          message: data.message || 'Invalid or expired discount code.',
        };
      }

      setAppliedCoupon(data.coupon);
      return {
        success: true,
        message: `Success! ${data.coupon.discountPercent}% discount applied (${data.formattedDiscount}).`,
      };
    } catch (_err) {
      return {
        success: false,
        message: 'Could not validate coupon. Please check connection.',
      };
    }
  };

  const removeCouponCode = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        subtotal,
        appliedCoupon,
        discountAmount,
        shippingFee,
        finalTotal,
        freeShippingThreshold,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        applyCouponCode,
        removeCouponCode,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
