"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Button from "../components/ui/Button";
import { api } from "@/lib/api";
import { saveSession } from "@/lib/auth";
import type { User } from "@/lib/types";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  const handleRegister = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      const user = await api.post<User>("/auth/register", {
        full_name: fullName,
        email,
        password,
      });
      saveSession(user);
      router.push("/dashboard");
    } catch (registerError) {
      setError(registerError instanceof Error ? registerError.message : "Erro ao criar conta");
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
              <UserPlus className="h-6 w-6 text-gold-400" />
            </div>
          </div>
          <h2 className="mt-6 text-center font-serif text-3xl font-semibold text-ink-900">
            Crie sua conta
          </h2>
          <p className="mt-2 text-center text-sm text-ink-500">
            Já tem acesso?{" "}
            <Link href="/login" className="font-medium text-gold-600 hover:text-gold-700">
              Entrar
            </Link>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="rounded-2xl border border-ink-900/10 bg-cream-200 px-4 py-8 shadow-sm sm:px-10">
            <form className="space-y-6" onSubmit={handleRegister}>
              <div>
                <label htmlFor="full_name" className="block text-sm font-medium text-ink-700">
                  Nome completo
                </label>
                <input
                  id="full_name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                  className="mt-1 block w-full rounded-md border border-ink-900/15 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="mt-1 block w-full rounded-md border border-ink-900/15 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-ink-700">
                  Senha
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  className="mt-1 block w-full rounded-md border border-ink-900/15 px-3 py-2 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-200 sm:text-sm"
                />
              </div>
              {error && (
                <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
              )}
              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? "Criando..." : "Criar conta"}
              </Button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
