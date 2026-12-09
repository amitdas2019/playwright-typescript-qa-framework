import { test, expect } from '@playwright/test';
import { RestfulBookerClient, BookingPayload } from '../../src/api/RestfulBookerClient';

const apiURL = process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com';
const booking: BookingPayload = {
  firstname: 'Amit', lastname: 'QA',
  totalprice: 275, depositpaid: true,
  bookingdates: { checkin: '2026-12-10', checkout: '2026-12-15' },
  additionalneeds: 'Breakfast'
};

test.describe('Restful-Booker API', () => {
  test('health endpoint responds successfully', async ({ request }) => {
    const response = await request.get(`${apiURL}/ping`);
    expect(response.status()).toBe(201);
  });

  test('create, retrieve, update and delete a booking', async ({ request }) => {
    const client = new RestfulBookerClient(request, apiURL);
    const created = await client.createBooking(booking);
    expect(created.bookingid).toBeGreaterThan(0);
    expect(created.booking.firstname).toBe(booking.firstname);

    const fetched = await client.getBooking(created.bookingid);
    expect(fetched.lastname).toBe(booking.lastname);
    expect(fetched.totalprice).toBe(275);

    const updated = { ...booking, totalprice: 350, additionalneeds: 'Dinner' };
    await client.updateBooking(created.bookingid, updated);
    const afterUpdate = await client.getBooking(created.bookingid);
    expect(afterUpdate.totalprice).toBe(350);
    expect(afterUpdate.additionalneeds).toBe('Dinner');

    await client.deleteBooking(created.bookingid);
    const deleted = await request.get(`${apiURL}/booking/${created.bookingid}`);
    expect(deleted.status()).toBe(404);
  });
});