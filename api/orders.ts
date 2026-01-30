import { z } from 'zod';
import { store } from '../src/server/store';
import { menuItems } from '../src/server/menu';
import type { OrderStatus } from '../src/types/order';

function ensureSeeded() {
  if (store.getMenu().length === 0) {
    store.seedMenu(menuItems);
  }
}

function simulateProgress(orderId: string) {
  const sequence: OrderStatus[] = ['Preparing', 'Out for Delivery', 'Delivered'];
  sequence.forEach((status, i) => {
    setTimeout(() => {
      store.updateOrderStatus(orderId, status);
    }, (i + 1) * 8000);
  });
}

const orderStatusSchema = z.enum(['Order Received', 'Preparing', 'Out for Delivery', 'Delivered']);
const orderCreateSchema = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      description: z.string(),
      price: z.number().nonnegative(),
      image: z.string().optional(),
      category: z.string(),
      quantity: z.number().int().positive(),
    })
  ).min(1, 'At least one item is required'),
  deliveryDetails: z.object({
    name: z.string().min(2),
    address: z.string().min(5),
    phone: z.string().min(7),
  }),
  total: z.number().nonnegative(),
});

export default async function handler(req: any, res: any) {
  ensureSeeded();

  if (req.method === 'GET') {
    return res.status(200).json(store.listOrders());
  }

  if (req.method === 'POST') {
    try {
      const parsed = orderCreateSchema.safeParse(req.body ?? {});
      if (!parsed.success) {
        return res.status(400).json({ errors: parsed.error.flatten() });
      }
      const order = store.createOrder(parsed.data);
      simulateProgress(order.id);
      return res.status(201).json(order);
    } catch (e) {
      return res.status(400).json({ message: 'Invalid JSON body' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ message: 'Method Not Allowed' });
}
