import { APIRequestContext, expect } from '@playwright/test';

export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
}

export class RestfulBookerClient {
  private token?: string;
  constructor(private readonly request: APIRequestContext, private readonly baseURL: string) {}

  async authenticate(username = process.env.API_USERNAME ?? 'admin',
                     password = process.env.API_PASSWORD ?? 'password123'): Promise<void> {
    const response = await this.request.post(`${this.baseURL}/auth`, {
      data: { username, password }
    });
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    this.token = body.token;
    expect(this.token).toBeTruthy();
  }

  async createBooking(payload: BookingPayload): Promise<{ bookingid: number; booking: BookingPayload }> {
    const response = await this.request.post(`${this.baseURL}/booking`, { data: payload });
    expect(response.status()).toBe(200);
    return response.json();
  }

  async getBooking(id: number): Promise<BookingPayload> {
    const response = await this.request.get(`${this.baseURL}/booking/${id}`);
    expect(response.status()).toBe(200);
    return response.json();
  }

  async updateBooking(id: number, payload: BookingPayload): Promise<void> {
    if (!this.token) await this.authenticate();
    const response = await this.request.put(`${this.baseURL}/booking/${id}`, {
      headers: { Cookie: `token=${this.token}` },
      data: payload
    });
    expect(response.status()).toBe(200);
  }

  async deleteBooking(id: number): Promise<void> {
    if (!this.token) await this.authenticate();
    const response = await this.request.delete(`${this.baseURL}/booking/${id}`, {
      headers: { Cookie: `token=${this.token}` }
    });
    expect([201, 200]).toContain(response.status());
  }
}