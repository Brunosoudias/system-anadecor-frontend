"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getAdminSession, loginAdmin } from "@/lib/auth";

const inputClass =
  "w-full rounded-lg border border-brand-brown/15 bg-white px-4 py-3 font-sans text-sm text-brand-text placeholder:text-brand-text-muted/60 focus:border-brand-brown focus:outline-none focus:ring-1 focus:ring-brand-brown";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getAdminSession()) {
      router.replace("/admin");
    }
  }, [router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginAdmin(email, password);
      const from = searchParams.get("from");
      router.push(from?.startsWith("/admin") ? from : "/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao entrar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-surface px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-brown text-white">
            <Lock className="h-6 w-6" aria-hidden />
          </div>
          <Link
            href="/"
            className="font-serif text-2xl font-bold text-brand-brown"
          >
            AnaDecor
          </Link>
          <p className="mt-2 font-sans text-sm text-brand-text-muted">
            Acesso ao painel administrativo
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-8 shadow-card"
        >
          {error && (
            <p
              role="alert"
              className="mb-4 rounded-lg bg-red-50 px-4 py-3 font-sans text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <div className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted"
              >
                E-mail
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-2 block font-sans text-xs font-medium uppercase tracking-wider text-brand-text-muted"
              >
                Senha
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                placeholder="••••••••"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="brown"
            className="mt-8 w-full disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <p className="mt-6 text-center font-sans text-sm text-brand-text-muted">
          <Link href="/" className="text-brand-brown hover:underline">
            Voltar ao site
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-brand-surface">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-brown border-t-transparent" />
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
