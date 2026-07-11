import type { APIRoute } from 'astro';
import { orders } from '@wix/pricing-plans';

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const { planId } = await request.json();
    const wixClient = (locals as any).wixClient;
    const result = await wixClient.use(orders).createOnlineOrder({ planId });
    return new Response(JSON.stringify({ orderId: result._id, checkoutUrl: result.wixPayOrderId }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
};
