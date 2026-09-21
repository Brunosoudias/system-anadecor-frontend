import type { User } from "./types";

export type AdminUser = {
  id: number;
  email: string;
  full_name: string;
};

const ADMIN_STORAGE_KEY = "anadecor_admin_session";
const SESSION_KEY = "anadecor_user";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export function getAdminSession(): AdminUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

export function setAdminSession(user: AdminUser): void {
  localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(user));
}

export function clearAdminSession(): void {
  localStorage.removeItem(ADMIN_STORAGE_KEY);
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<AdminUser> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const message =
      response.status === 401
        ? "E-mail ou senha inválidos."
        : "Não foi possível entrar. Tente novamente.";
    throw new Error(message);
  }

  const user = (await response.json()) as AdminUser;
  setAdminSession(user);
  return user;
}

export function saveSession(user: User) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSession(): User | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as User;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
