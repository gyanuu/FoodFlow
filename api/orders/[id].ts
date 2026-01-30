import { z } from 'zod';
import { store } from '../../src/server/store';
import { menuItems } from '../../src/server/menu';

function ensureSeeded() {
  if (store.getMenu().length === 0) {
    store.seedMenu(menuItems);
  }
}

const statusSchema = z.enum(['Order Received', 'Preparing', 'Out for Delivery', 'Delivered']);

export default async function handler(req: any, res: any) {
  ensureSeeded();
  const { id } = req.query as { id?: string };
  if (!id) return res.status(400).json({ message: 'Missing id' });

  if (req.method === 'GET') {
    const order = store.getOrder(id);
    if (!order) return res.status(404).json({ message: 'Not Found' });
    return res.status(200).json(order);
  }

  if (req.method === 'PATCH') {
    const parsed = z.object({ status: statusSchema }).safeParse(req.body ?? {});
    if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });
    const updated = store.updateOrderStatus(id, parsed.data.status);
    if (!updated) return res.status(404).json({ message: 'Not Found' });
    return res.status(200).json(updated);
  }

  res.setHeader('Allow', 'GET, PATCH');
  return res.status(405).json({ message: 'Method Not Allowed' });
}
