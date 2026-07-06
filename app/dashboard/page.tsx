"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { videos } from "@/data/videos";

export default function DashboardPage() {
  const router = useRouter();
  const [cargando, setCargando] = useState(true);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const revisarSesion = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
        return;
      }

      setEmail(data.user.email ?? null);
      setCargando(false);
    };

    revisarSesion();
  }, [router]);

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (cargando) {
    return (
      <main className="min-h-screen bg-[#0B1118] text-white flex items-center justify-center px-6">
        <p className="text-zinc-400">Cargando portal privado...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B1118] text-white">
      <header className="border-b border-white/10 px-6 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
          <div>
            <p className="text-sm text-[#E85D24] font-semibold">Voz Flow</p>
            <h1 className="text-2xl font-bold">Portal privado de videos</h1>
            <p className="text-sm text-zinc-500 mt-1">
              Sesión iniciada: {email}
            </p>
          </div>

          <button
            onClick={cerrarSesion}
            className="text-sm text-zinc-400 hover:text-white"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="px-6 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p className="text-zinc-400 mb-2">Contenido disponible</p>

            <h2 className="text-4xl font-bold mb-4">
              Biblioteca de capacitación
            </h2>

            <p className="max-w-2xl text-zinc-400">
              Aquí encontrarás los 15 videos privados de Voz Flow, organizados
              para revisar el contenido de forma clara, profesional y ordenada.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {videos.map((video) => (
              <Link
                key={video.id}
                href={`/videos/${video.id}`}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition"
              >
                <div className="aspect-video rounded-xl bg-black/50 border border-white/10 mb-5 flex items-center justify-center">
                  <p className="text-zinc-500">
                    {video.videoUrl ? "Video disponible" : "Video pendiente"}
                  </p>
                </div>

                <p className="text-sm text-[#E85D24] font-semibold mb-2">
                  {video.duracion}
                </p>

                <h3 className="text-xl font-bold mb-2">{video.titulo}</h3>

                <p className="text-zinc-400 mb-5">{video.descripcion}</p>

                <span className="inline-block rounded-xl bg-[#E85D24] px-5 py-3 font-semibold text-white">
                  Ver video
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}