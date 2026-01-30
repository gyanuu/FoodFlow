import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Order = {
  id: string;
  status: string;
  total: number;
  createdAt: string | Date;
  items: Array<{ id: string; name: string; quantity: number; price: number }>;
};

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const base = (import.meta.env.VITE_API_URL as string | undefined) ?? "";

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${base}/api/orders`);
      const data = await res.json();
      setOrders(data);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const patchStatus = async (id: string, status: "Order Received" | "Preparing" | "Out for Delivery" | "Delivered") => {
    setUpdatingId(id);
    try {
      const res = await fetch(`${base}/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      const updated = await res.json();
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: updated.status } : o)));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Orders</h1>
        <Button onClick={fetchOrders} disabled={loading}>{loading ? "Refreshing..." : "Refresh"}</Button>
      </div>
      {orders.length === 0 && (
        <p className="text-muted-foreground">No orders yet.</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {orders.map((o) => (
          <Card key={o.id} className="hover:shadow-card-hover transition-shadow">
            <CardHeader className="flex-row items-start justify-between">
              <div>
                <CardTitle className="text-lg">{o.id}</CardTitle>
                <CardDescription>
                  Placed {new Date(o.createdAt).toLocaleString()} — Total ${o.total.toFixed(2)}
                </CardDescription>
              </div>
              <Badge variant="secondary">{o.status}</Badge>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {o.items.map((it) => (
                  <li key={it.id} className="flex justify-between text-sm">
                    <span>{it.name} × {it.quantity}</span>
                    <span>${(it.price * it.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 items-center">
                <span className="text-sm text-muted-foreground">Admin actions:</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => patchStatus(o.id, "Order Received")}
                  disabled={updatingId === o.id}
                >
                  Set Received
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => patchStatus(o.id, "Preparing")}
                  disabled={updatingId === o.id}
                >
                  Set Preparing
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => patchStatus(o.id, "Out for Delivery")}
                  disabled={updatingId === o.id}
                >
                  Set Out for Delivery
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => patchStatus(o.id, "Delivered")}
                  disabled={updatingId === o.id}
                >
                  Mark Delivered
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
