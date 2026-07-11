import type { APIRoute } from 'astro';
import { services } from '@wix/bookings';

export const GET: APIRoute = async ({ locals }) => {
  try {
    const wixClient = (locals as any).wixClient;
    const result = await wixClient.use(services).queryServices().find();
    return new Response(JSON.stringify({ services: result.items }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
};
