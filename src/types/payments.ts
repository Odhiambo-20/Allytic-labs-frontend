import type { RobotCatalogueItem } from './products';

export type PaymentMethod = 'stripe' | 'mpesa' | 'qr';
export type ShippingMethod = 'standard' | 'express' | 'overnight';

export interface OrderForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
}

export interface OrderTotals {
  subtotal: string;
  shipping: string;
  tax: string;
  total: string;
}

export interface PaymentRequest {
  userId: string;
  amount: number;
  currency: 'USD' | 'KES';
  paymentMethod: 'STRIPE' | 'MPESA' | 'QR_CODE';
  description: string;
  merchantId?: string;
  merchantName?: string;
  orderId?: string;
  customerEmail: string;
  customerPhone?: string;
  phoneNumber?: string;
  idempotencyKey: string;
  timestamp: number;
  metadata: Record<string, string>;
}

export interface PaymentResponse {
  paymentId?: string;
  clientSecret?: string;
  checkoutUrl?: string;
  message?: string;
  error?: string;
  [key: string]: unknown;
}

export interface StripePaymentResponse extends PaymentResponse {}
export interface MpesaPaymentResponse extends PaymentResponse {
  checkoutRequestId?: string;
  merchantRequestId?: string;
}

export interface OrderLocationState {
  robot?: RobotCatalogueItem;
}
