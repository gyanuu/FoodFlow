import { Hono } from "hono";
import { z } from "zod";
import { store } from "./store";
import { menuItems } from "./menu";
import type { OrderStatus } from "../types/order";

// Seed menu from front-end data
store.seedMenu(menuItems);

const orderStatusSchema = z.enum(["Order Received", "Preparing", "Out for Delivery", "Delivered"]);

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
  ).min(1, "At least one item is required"),
  deliveryDetails: z.object({
    name: z.string().min(2),
    address: z.string().min(5),
    phone: z.string().min(7),
  }),
  total: z.number().nonnegative(),
});

// SSE subscribers per order id
const subscribers = new Map<string, Set<(status: OrderStatus) => void>>();

function emitStatus(orderId: string, status: OrderStatus) {
  const subs = subscribers.get(orderId);
  if (!subs) return;
  for (const cb of subs) cb(status);
}

function simulateProgress(orderId: string) {
  const sequence: OrderStatus[] = ["Preparing", "Out for Delivery", "Delivered"];
  sequence.forEach((status, i) => {
    setTimeout(() => {
      const updated = store.updateOrderStatus(orderId, status);
      if (updated) emitStatus(orderId, updated.status);
    }, (i + 1) * 8000);
  });
}

export const app = new Hono();

app.get("/api/menu", (c) => {
  return c.json(store.getMenu());
});

app.get("/api/orders", (c) => {
  return c.json(store.listOrders());
});

app.get("/api/orders/:id", (c) => {
  const id = c.req.param("id");
  const order = store.getOrder(id);
  if (!order) return c.json({ message: "Not Found" }, 404);
  return c.json(order);
});

app.post("/api/orders", async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = orderCreateSchema.safeParse(body);
  if (!parsed.success) return c.json({ errors: parsed.error.flatten() }, 400);
  const order = store.createOrder(parsed.data);
  simulateProgress(order.id);
  return c.json(order, 201);
});

app.patch("/api/orders/:id", async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json().catch(() => null);
  const parsed = z.object({ status: orderStatusSchema }).safeParse(body);
  if (!parsed.success) return c.json({ errors: parsed.error.flatten() }, 400);
  const updated = store.updateOrderStatus(id, parsed.data.status);
  if (!updated) return c.json({ message: "Not Found" }, 404);
  emitStatus(id, updated.status);
  return c.json(updated);
});

// Server-Sent Events for real-time status
app.get("/api/orders/:id/stream", async (c) => {
  const id = c.req.param("id");
  const order = store.getOrder(id);
  if (!order) return c.json({ message: "Not Found" }, 404);

  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      const send = (status: OrderStatus) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ status })}\n\n`));
      };
      // Add subscriber
      let set = subscribers.get(id);
      if (!set) {
        set = new Set();
        subscribers.set(id, set);
      }
      set.add(send);
      // Send initial status
      send(order.status);
    },
    cancel() {
      const set = subscribers.get(id);
      if (set) set.clear();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
});
