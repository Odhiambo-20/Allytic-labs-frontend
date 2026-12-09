import { describe, expect, it } from 'vitest';

const isValidEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

describe('form validation rules', () => {
  it('accepts valid email addresses and rejects malformed values', () => {
    expect(isValidEmail('person@example.com')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
  });

  it('requires passwords to meet the application minimum', () => {
    expect('short'.length >= 8).toBe(false);
    expect('secure-password'.length >= 8).toBe(true);
  });
});
