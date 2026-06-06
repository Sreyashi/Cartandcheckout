import { useState, useMemo, useCallback } from 'react';
import { CartItem, Product } from '../types';
import { FREE_SHIPPING_THRESHOLD } from '../data/products';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addItem = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const shippingCost = useMemo(
    () => (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 9.99),
    [subtotal]
  );

  const total = useMemo(
    () => subtotal + shippingCost,
    [subtotal, shippingCost]
  );

  const freeShippingGap = useMemo(
    () => Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
    [subtotal]
  );

  const freeShippingProgress = useMemo(
    () => Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100),
    [subtotal]
  );

  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  return {
    items,
    isCartOpen,
    setIsCartOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    shippingCost,
    total,
    freeShippingGap,
    freeShippingProgress,
    qualifiesForFreeShipping,
  };
}
