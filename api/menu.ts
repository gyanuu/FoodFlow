import { store } from '../src/server/store';
import { menuItems } from '../src/server/menu';

function ensureSeeded() {
  if (store.getMenu().length === 0) {
    store.seedMenu(menuItems);
  }
}

export default async function handler(req: any, res: any) {
  ensureSeeded();
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  return res.status(200).json(store.getMenu());
}
