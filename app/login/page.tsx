"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const ingresar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMensaje("");
    setCargando(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setCargando(false);

    if (error) {
      setMensaje("Correo o contraseña incorrectos.");
      return;
    }

    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-[#0B1118] text-white flex items-center justify-center px-6">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <p className="text-sm text-[#E85D24] font-semibold mb-3">
          Acceso privado
        </p>

        <h1 className="text-3xl font-bold mb-3">
          Ingresa al portal de Voz Flow
        </h1>

        <p className="text-zinc-400 mb-8">
          Este portal es exclusivo para usuarios autorizados. Ingresa con el
          correo y la contraseña que el equipo de Voz Flow te compartió.
        </p>

        <form onSubmit={ingresar} className="space-y-4">
          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="tu.correo@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-[#E85D24]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-300 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="Ingresa tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-[#E85D24]"
              required
            />
          </div>

          {mensaje && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {mensaje}
            </p>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-xl bg-[#E85D24] py-3 font-semibold text-white hover:opacity-90 transition disabled:opacity-50"
          >
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500 mt-6">
          Si no tienes acceso, solicita que tu correo sea autorizado.
        </p>

        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-zinc-400 hover:text-white">
            ← Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}