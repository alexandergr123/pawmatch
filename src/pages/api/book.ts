import type { APIRoute } from 'astro';
import { bookings } from '@wix/bookings';

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const { serviceId, startTime, endTime, contactDetails } = body;

    const wixClient = (locals as any).wixClient;
    const booking = await wixClient.use(bookings).createBooking({
      booking: {
        bookedEntity: {
          slot: {
            serviceId,
            startDate: startTime,
            endDate: endTime,
          }
        },
        contactDetails,
        numberOfParticipants: 1,
      }
    });

    return new Response(JSON.stringify({ booking }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
};
