import { describe, it, expect } from "vitest";
import { app } from "../server/app";

const json = (data: unknown) => ({
  body: JSON.stringify(data),
  headers: { "Content-Type": "application/json" },
});

describe("REST API", () => {
  it("returns menu items", async () => {
    const res = await app.request("/api/menu");
    expect(res.status).toBe(200);
    const menu = await res.json();
    expect(Array.isArray(menu)).toBe(true);
    expect(menu.length).toBeGreaterThan(0);
  });

  it("validates order payload", async () => {
    const res = await app.request("/api/orders", { method: "POST", ...json({}) });
    expect(res.status).toBe(400);
  });

  it("creates and retrieves an order", async () => {
    const orderPayload = {
      items: [
        {
          id: "1",
          name: "Test",
          description: "desc",
          price: 10,
          image: "",
          category: "Cat",
          quantity: 2,
        },
      ],
      deliveryDetails: { name: "Alice", address: "123 Street", phone: "555-1234" },
      total: 20,
    };

    const create = await app.request("/api/orders", { method: "POST", ...json(orderPayload) });
    expect(create.status).toBe(201);
    const created = await create.json();
    expect(created.id).toMatch(/^ORD-/);
    expect(created.status).toBe("Order Received");

    const get = await app.request(`/api/orders/${created.id}`);
    expect(get.status).toBe(200);
    const fetched = await get.json();
    expect(fetched.id).toBe(created.id);
  });

  it("updates order status", async () => {
    const payload = {
      items: [
        {
          id: "1",
          name: "Test",
          description: "desc",
          price: 10,
          image: "",
          category: "Cat",
          quantity: 1,
        },
      ],
      deliveryDetails: { name: "Bob", address: "456 Ave", phone: "555-5678" },
      total: 10,
    };
    const create = await app.request("/api/orders", { method: "POST", ...json(payload) });
    const created = await create.json();

    const patch = await app.request(`/api/orders/${created.id}`, { method: "PATCH", ...json({ status: "Preparing" }) });
    expect(patch.status).toBe(200);
    const updated = await patch.json();
    expect(updated.status).toBe("Preparing");
  });
});
