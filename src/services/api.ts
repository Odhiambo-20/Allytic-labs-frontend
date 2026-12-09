import { API_V1_BASE_URL } from '../config/api';
import type {
  ApiError,
  ApiErrorResponse,
  ApiMutationResponse,
  ContactFormData,
  ContactRecord,
  Credentials,
  Drone,
  NewsletterSubscriber,
  Robot,
  SolarPanel,
} from '../types/api';
import type { AuthResponse, LoginForm, RegistrationRequest } from '../types/auth';
import type { MpesaPaymentResponse, PaymentRequest, PaymentResponse, StripePaymentResponse } from '../types/payments';

const API_BASE_URL = API_V1_BASE_URL;

console.log('API Configuration Loaded');
console.log('Base URL:', API_BASE_URL);
console.log('Environment:', import.meta.env.MODE);

const basicAuthHeader = ({ username, password }: Credentials): string =>
  `Basic ${btoa(`${username}:${password}`)}`;

const fetchAPI = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> => {
  const url = `${API_BASE_URL}${endpoint}`;

  console.log('Request Details:', {
    method: options.method || 'GET',
    url,
    timestamp: new Date().toISOString(),
  });

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    console.log('Response received:', {
      status: response.status,
      statusText: response.statusText,
      url,
    });

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}: ${response.statusText}`;

      try {
        const errorData = (await response.json()) as ApiErrorResponse;
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch {
        console.warn('Could not parse error response body');
      }

      const error = new Error(errorMessage) as ApiError;
      error.status = response.status;
      error.statusText = response.statusText;

      console.error('API request failed:', {
        endpoint,
        status: response.status,
        message: errorMessage,
      });

      throw error;
    }

    if (response.status === 204) {
      return undefined as T;
    }

    const data = (await response.json()) as T;
    console.log('Data successfully retrieved from:', endpoint);
    return data;
  } catch (error) {
    const apiError = error instanceof Error ? error : new Error('Unknown API error');

    if (apiError.name === 'TypeError' && apiError.message.includes('fetch')) {
      console.error('Network error - Cannot reach backend:', {
        endpoint,
        baseURL: API_BASE_URL,
      });
      apiError.message = 'Cannot connect to server. Please check if the backend is running.';
    } else if (apiError.name === 'SyntaxError') {
      console.error('JSON parsing error:', { endpoint });
      apiError.message = 'Invalid response from server';
    } else {
      console.error('API Error:', {
        endpoint,
        error: apiError.message,
        stack: apiError.stack,
      });
    }

    throw apiError;
  }
};

export const droneAPI = {
  getAll: (): Promise<Drone[]> => fetchAPI<Drone[]>('/drones'),
  getById: (id: string): Promise<Drone> => fetchAPI<Drone>(`/drones/${id}`),
  create: (droneData: Partial<Drone>, credentials: Credentials): Promise<Drone> =>
    fetchAPI<Drone>('/drones', {
      method: 'POST',
      body: JSON.stringify(droneData),
      headers: { Authorization: basicAuthHeader(credentials) },
    }),
  update: (id: string, droneData: Partial<Drone>, credentials: Credentials): Promise<Drone> =>
    fetchAPI<Drone>(`/drones/${id}`, {
      method: 'PUT',
      body: JSON.stringify(droneData),
      headers: { Authorization: basicAuthHeader(credentials) },
    }),
  delete: (id: string, credentials: Credentials): Promise<void> =>
    fetchAPI<void>(`/drones/${id}`, {
      method: 'DELETE',
      headers: { Authorization: basicAuthHeader(credentials) },
    }),
};

export const robotAPI = {
  getAll: (): Promise<Robot[]> => fetchAPI<Robot[]>('/robots'),
  getById: (id: string): Promise<Robot> => fetchAPI<Robot>(`/robots/${id}`),
  getByType: (type: string): Promise<Robot[]> =>
    fetchAPI<Robot[]>(`/robots?type=${encodeURIComponent(type)}`),
};

export const solarPanelAPI = {
  getAll: (): Promise<SolarPanel[]> => fetchAPI<SolarPanel[]>('/solar-panels'),
  getById: (id: string): Promise<SolarPanel> =>
    fetchAPI<SolarPanel>(`/solar-panels/${id}`),
};

export const contactAPI = {
  submit: (contactData: ContactFormData): Promise<ApiMutationResponse> =>
    fetchAPI<ApiMutationResponse>('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    }),
  getAll: (credentials: Credentials): Promise<ContactRecord[]> =>
    fetchAPI<ContactRecord[]>('/contact', {
      headers: { Authorization: basicAuthHeader(credentials) },
    }),
};

export const newsletterAPI = {
  subscribe: (email: string): Promise<ApiMutationResponse> =>
    fetchAPI<ApiMutationResponse>('/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  getAll: (credentials: Credentials): Promise<NewsletterSubscriber[]> =>
    fetchAPI<NewsletterSubscriber[]>('/newsletter', {
      headers: { Authorization: basicAuthHeader(credentials) },
    }),
};

export const authAPI = {
  login: (credentials: LoginForm): Promise<AuthResponse> =>
    fetchAPI<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username: credentials.email, password: credentials.password }),
    }),
  register: (registration: RegistrationRequest): Promise<AuthResponse> =>
    fetchAPI<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(registration),
    }),
};

export const paymentsAPI = {
  createStripeIntent: (request: PaymentRequest, token: string): Promise<StripePaymentResponse> =>
    fetchAPI<StripePaymentResponse>('/payments/stripe/create-intent', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(request),
    }),
  initiateMpesa: (request: PaymentRequest, token: string): Promise<MpesaPaymentResponse> =>
    fetchAPI<MpesaPaymentResponse>('/payments/mpesa/stkpush', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(request),
    }),
  generateQr: (request: PaymentRequest, token: string): Promise<PaymentResponse> =>
    fetchAPI<PaymentResponse>('/payments/qr/generate', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(request),
    }),
};

export default {
  droneAPI,
  robotAPI,
  solarPanelAPI,
  contactAPI,
  newsletterAPI,
  authAPI,
  paymentsAPI,
};
