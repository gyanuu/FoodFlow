export const config = { runtime: 'edge' };

import { store } from '../../../src/server/store';
import type { Order } from '../../../src/types/order';

function getOrder(id: string): Order | undefined {
  // Access shared in-memory store (best-effort on Edge; not durable)
  return store.getOrder(id);
}

export default async function handler(req: Request) {
  const url = new URL(req.url);
  const id = url.pathname.split('/').slice(-2)[0];
  if (!id) {
    return new Response(JSON.stringify({ message: 'Missing id' }), { status: 400 });
  }
  const initial = getOrder(id);
  if (!initial) {
    return new Response(JSON.stringify({ message: 'Not Found' }), { status: 404 });
  }

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const encoder = new TextEncoder();
      let lastStatus = initial.status;
      const send = (data: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      send({ status: lastStatus });

      const interval = setInterval(() => {
        const current = getOrder(id);
        if (!current) return; // keep alive
        if (current.status !== lastStatus) {
          lastStatus = current.status;
          send({ status: lastStatus });
          if (lastStatus === 'Delivered') {
            clearInterval(interval);
            controller.close();
          }
        } else {
          // heartbeat to keep connection alive
          controller.enqueue(encoder.encode(`:\n\n`));
        }
      }, 5000);

      // safety timeout (60s)
      const timeout = setTimeout(() => {
        clearInterval(interval);
        controller.close();
      }, 60000);

      // cleanup on cancel
      // @ts-ignore: types differ across runtimes
      controller.signal?.addEventListener?.('abort', () => {
        clearInterval(interval);
        clearTimeout(timeout);
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'Transfer-Encoding': 'chunked',
    },
  });
}
