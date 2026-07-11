import type { APIRoute } from 'astro';
import { plans } from '@wix/pricing-plans';

export const GET: APIRoute = async ({ locals }) => {
  try {
    const wixClient = (locals as any).wixClient;
    const result = await wixClient.use(plans).listPublicPlans();
    return new Response(JSON.stringify({ plans: result.plans || [] }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message, plans: [] }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
};
