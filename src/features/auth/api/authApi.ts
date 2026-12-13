import { apiDelete, apiGet, apiPost } from '../../../api/apiClient';

export type AppUser = {
  id: number;
  email: string;
  name: string | null;
  avatarUrl: string | null;
};

export type AuthResponse = {
  token: string;
  user: AppUser;
};

export const authApi = {
  me: () => apiGet<AppUser>('/auth/me'),
  google: (credential: string, termsAccepted: boolean) => apiPost<AuthResponse>('/auth/google', { credential, termsAccepted }),
  requestOtp: (email: string) => apiPost<{ email: string; expiresInSeconds: number }>('/auth/otp/request', { email }),
  verifyOtp: (email: string, code: string, termsAccepted: boolean) =>
    apiPost<AuthResponse>('/auth/otp/verify', { email, code, termsAccepted }),
  /** Deletes the account and everything the member added. Cannot be undone. */
  deleteAccount: () => apiDelete<null>('/me/account'),
};
