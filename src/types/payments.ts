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
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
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
