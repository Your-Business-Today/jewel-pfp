import { redirect } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';
import { legacyBookingHost, bookingAddressFor } from '$lib/booking/legacyRedirects.js';
import { guardAdmin } from '$lib/server/admin/guard.js';

const movedPermanently = 301;

/** @type {import('@sveltejs/kit').Handle} */
async function redirectLegacyBookingSite({ event, resolve }) {
  const { url } = event;
  const isLegacyBookingSite = url.hostname === legacyBookingHost;
  if (!isLegacyBookingSite) return resolve(event);
  const bookingAddress = bookingAddressFor(url);
  redirect(movedPermanently, bookingAddress);
}

export const handle = sequence(redirectLegacyBookingSite, guardAdmin);
