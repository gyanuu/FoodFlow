import { app } from "./app";
import { serve } from "@hono/node-server";

const port = Number(process.env.PORT ?? 5174);

if (typeof Bun !== "undefined") {
  Bun.serve({
    port,
    fetch: app.fetch,
  });
  console.log(`API server running (Bun) on http://localhost:${port}`);
} else {
  serve({ fetch: app.fetch, port });
  console.log(`API server running (Node) on http://localhost:${port}`);
}
