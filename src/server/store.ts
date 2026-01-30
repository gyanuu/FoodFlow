import { CartItem, DeliveryDetails, Order, OrderStatus, MenuItem } from "../types/order";

type OrderRecord = Order;

class InMemoryStore {
  private orders: Map<string, OrderRecord> = new Map();
  private menu: MenuItem[] = [];

  seedMenu(items: MenuItem[]) {
    this.menu = items;
  }

  getMenu() {
    return this.menu;
  }

  createOrder(payload: {
    items: CartItem[];
    deliveryDetails: DeliveryDetails;
    total: number;
  }): OrderRecord {
    const id = `ORD-${Date.now()}`;
    const order: OrderRecord = {
      id,
      items: payload.items,
      deliveryDetails: payload.deliveryDetails,
      status: "Order Received",
      total: payload.total,
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  listOrders(): OrderRecord[] {
    return Array.from(this.orders.values());
  }

  getOrder(id: string): OrderRecord | undefined {
    return this.orders.get(id);
  }

  updateOrderStatus(id: string, status: OrderStatus): OrderRecord | undefined {
    const existing = this.orders.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, status };
    this.orders.set(id, updated);
    return updated;
  }
}

export const store = new InMemoryStore();
