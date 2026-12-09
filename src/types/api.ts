export interface Credentials {
  username: string;
  password: string;
}

export interface ApiErrorResponse {
  message?: string;
  error?: string;
  [key: string]: unknown;
}

export interface ApiError extends Error {
  status?: number;
  statusText?: string;
}

export interface Drone {
  id: string;
  name: string;
  type?: string;
  description?: string;
  imageUrl?: string;
  [key: string]: unknown;
}

export interface Robot {
  id: string;
  name: string;
  type?: string;
  description?: string;
  imageUrl?: string;
  [key: string]: unknown;
}

export interface SolarPanel {
  id: string;
  name: string;
  type?: string;
  description?: string;
  imageUrl?: string;
  [key: string]: unknown;
}

export interface ContactFormData {
  firstName: string;
  lastName?: string;
  email: string;
  helpType?: string;
  message: string;
  phone?: string;
  company?: string;
}

export interface ContactRecord extends ContactFormData {
  id: string;
  createdAt?: string;
}

export interface NewsletterSubscription {
  email: string;
}

export interface NewsletterSubscriber extends NewsletterSubscription {
  id: string;
  createdAt?: string;
}

export interface ApiMutationResponse {
  message?: string;
  success?: boolean;
  [key: string]: unknown;
}
