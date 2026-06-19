import api from './api';
import type { AuthUser, LoginPayload, User } from '@/types';

const TOKEN_KEY = 'autolux_token';
const USER_KEY = 'autolux_user';

export async function login(payload: LoginPayload): Promise<AuthUser> {
  const { data: users } = await api.get<User[]>('/users', {
    params: { email: payload.email },
  });

  const user = users.find((u) => u.email === payload.email);

  if (!user || user.password !== payload.password) {
    throw new Error('Email atau password salah.');
  }

  // Demo token — in a real backend this would be a signed JWT
  const fakeToken = btoa(`${user.id}:${Date.now()}`);
  const authUser: AuthUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
  };

  localStorage.setItem(TOKEN_KEY, fakeToken);
  localStorage.setItem(USER_KEY, JSON.stringify(authUser));

  return authUser;
}

export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  return Boolean(getToken() && getStoredUser());
}
