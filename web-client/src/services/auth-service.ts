import { LoginPayload, RegisterPayload } from '@/schema/auth-schema';
import { AuthResponse } from '@/types/auth';
import { api } from '../lib/axios';


export const authService = {
    login: (payload: LoginPayload): Promise<AuthResponse> =>
        api.post<AuthResponse>("/api/auth/login", payload),

    register: (payload: RegisterPayload): Promise<AuthResponse> =>
        api.post<AuthResponse>("/api/auth/register", payload),

    forgotPassword: (email: string): Promise<void> =>
        api.post<void>("/api/auth/forgot-password", { email }),
}