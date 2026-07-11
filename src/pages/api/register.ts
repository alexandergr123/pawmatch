import type { APIRoute } from 'astro';
import { authentication } from '@wix/members';

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const { email, password, firstName, lastName } = await request.json();
    const wixClient = (locals as any).wixClient;

    const result = await wixClient.use(authentication).register({
      email,
      password,
      profile: { firstName, lastName }
    });

    return new Response(JSON.stringify({ member: result.member }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
};
