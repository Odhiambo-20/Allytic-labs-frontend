import { afterEach, describe, expect, it, vi } from 'vitest';
import { authAPI, paymentsAPI } from '../services/api';

describe('typed API services', () => {
  afterEach(() => vi.restoreAllMocks());

  it('sends login credentials using the backend username contract', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ status: 'success', accessToken: 'token-1', userId: 'user-1' }), { status: 200 }),
    );

    const result = await authAPI.login({ email: 'person@example.com', password: 'password123' });

    expect(result.accessToken).toBe('token-1');
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual({
      username: 'person@example.com',
      password: 'password123',
    });
  });

  it('sends an authenticated Stripe payment request', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ paymentId: 'payment-1', clientSecret: 'secret' }), { status: 200 }),
    );

    const result = await paymentsAPI.createStripeIntent({
      userId: 'user-1', amount: 100, currency: 'USD', paymentMethod: 'STRIPE',
      description: 'Robot order', customerEmail: 'person@example.com',
      idempotencyKey: 'order-1', timestamp: Date.now(), metadata: { productName: 'Robot' },
    }, 'access-token');

    expect(result.paymentId).toBe('payment-1');
    expect((fetchMock.mock.calls[0][1]?.headers as Record<string, string>).Authorization).toBe('Bearer access-token');
  });
});
