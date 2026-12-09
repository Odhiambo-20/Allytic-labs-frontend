export interface LoginForm {
  email: string;
  password: string;
}

export interface SignupForm {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  status?: string;
  accessToken?: string;
  refreshToken?: string;
  userId?: string;
  email?: string;
  username?: string;
  roles?: string[];
  message?: string;
  error?: string;
  errors?: Record<string, string | string[]>;
}

export interface RegistrationRequest extends SignupForm {
  name: string;
}

export interface OAuthSession {
  userId: string | null;
  email: string | null;
  username: string | null;
}
