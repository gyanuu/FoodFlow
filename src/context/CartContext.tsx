import React, { createContext, useContext, useState, useCallback } from 'react';
import { CartItem, MenuItem, Order, DeliveryDetails, OrderStatus } from '@/types/order';

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
  currentOrder: Order | null;
  placeOrder: (deliveryDetails: DeliveryDetails) => void;
  clearOrder: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  const addItem = useCallback((item: MenuItem) => {
    setItems((prev) => {
      const existingItem = prev.find((i) => i.id === item.id);
      if (existingItem) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== itemId));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.id === itemId ? { ...i, quantity } : i))
      );
    }
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const placeOrder = useCallback((deliveryDetails: DeliveryDetails) => {
    const API_URL = import.meta.env.VITE_API_URL as string | undefined;
    const base = API_URL ?? ""; // empty means use Vite proxy with relative /api
    const payload = {
      items: items.map((i) => ({ ...i })),
      deliveryDetails,
      total,
    };

    fetch(`${base}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error('Failed to place order');
        const created: Order = await res.json();
        setCurrentOrder(created);
        setItems([]);

        // Subscribe to SSE for status updates
        const es = new EventSource(`${base}/api/orders/${created.id}/stream`);
        es.onmessage = (ev) => {
          try {
            const data = JSON.parse(ev.data) as { status: OrderStatus };
            setCurrentOrder((prev) => (prev ? { ...prev, status: data.status } : null));
          } catch {}
        };
        es.onerror = () => {
          es.close();
        };
      })
      .catch(() => {
        // Fallback to client-side simulation
        const order: Order = {
          id: `ORD-${Date.now()}`,
          items: [...items],
          deliveryDetails,
          status: 'Order Received',
          total,
          createdAt: new Date(),
        };
        setCurrentOrder(order);
        setItems([]);
        const statuses: OrderStatus[] = ['Preparing', 'Out for Delivery', 'Delivered'];
        statuses.forEach((status, index) => {
          setTimeout(() => {
            setCurrentOrder((prev) => (prev ? { ...prev, status } : null));
          }, (index + 1) * 8000);
        });
      });
  }, [items, total]);

  const clearOrder = useCallback(() => {
    setCurrentOrder(null);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        total,
        itemCount,
        currentOrder,
        placeOrder,
        clearOrder,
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
