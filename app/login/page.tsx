"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Button from "../components/ui/Button";
import { api } from "@/lib/api";
import { saveSession } from "@/lib/auth";
import type { User } from "@/lib/types";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      const user = await api.post<User>("/auth/login", { email, password });
      saveSession(user);
      router.push("/dashboard");
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "E-mail ou senha inválidos");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Header />
      <div className="flex min-h-[calc(100vh-73px)] flex-col justify-center bg-cream-100 px-4 py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-900">
              <Lock className="h-6 w-6 text-gold-400" />
            </div>
          </div>
          <h2 className="mt-6 text-center font-serif text-3xl font-semibold text-ink-900">
            Entre na sua conta
          </h2>
          <p className="mt-2 text-center text-sm text-ink-500">
            Ou{" "}
            <Link href="/register" className="font-medium text-gold-600 hover:text-gold-700">
              crie uma nova conta
            </Link>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="rounded-2xl border border-ink-900/10 bg-cream-200 px-4 py-8 shadow-sm sm:px-10">
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink-700">
                  Email
                </label>
                <input
                  onChange={(event) => setEmail(event.target.value)}
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="mt-1 block w-full appearance-none rounded-md border border-ink-900/15 px-3 py-2 placeholder-ink-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200 sm:text-sm"
                  placeholder="Digite seu email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-ink-700">
                  Senha
                </label>
                <input
                  onChange={(event) => setPassword(event.target.value)}
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="mt-1 block w-full appearance-none rounded-md border border-ink-900/15 px-3 py-2 placeholder-ink-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200 sm:text-sm"
                  placeholder="Digite sua senha"
                />
              </div>

              {error && (
                <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
              )}

              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? "Entrando..." : "Entrar"}
              </Button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
