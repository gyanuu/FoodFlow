import { supabase } from "@/integrations/supabase/client";

export async function mongodbAction(
  action: 'findOne' | 'find' | 'insertOne' | 'updateOne' | 'deleteOne',
  collection: string,
  data?: Record<string, unknown>,
  filter?: Record<string, unknown>
) {
  const { data: result, error } = await supabase.functions.invoke('mongodb', {
    body: { action, collection, data, filter },
  });

  if (error) throw error;
  return result;
}

// Orders collection helpers
export const ordersDb = {
  async create(orderData: Record<string, unknown>) {
    return mongodbAction('insertOne', 'orders', orderData);
  },
  
  async findById(orderId: string) {
    return mongodbAction('findOne', 'orders', undefined, { _id: orderId });
  },
  
  async findByUser(userId: string) {
    return mongodbAction('find', 'orders', undefined, { userId });
  },
  
  async updateStatus(orderId: string, status: string) {
    return mongodbAction('updateOne', 'orders', { status }, { _id: orderId });
  },
};

// Menu items collection helpers
export const menuItemsDb = {
  async getAll() {
    return mongodbAction('find', 'menu_items');
  },
  
  async create(item: Record<string, unknown>) {
    return mongodbAction('insertOne', 'menu_items', item);
  },
  
  async update(itemId: string, data: Record<string, unknown>) {
    return mongodbAction('updateOne', 'menu_items', data, { _id: itemId });
  },
  
  async delete(itemId: string) {
    return mongodbAction('deleteOne', 'menu_items', undefined, { _id: itemId });
  },
};
