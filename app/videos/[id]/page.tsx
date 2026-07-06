"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { videos } from "@/data/videos";

export default function VideoPage() {
  const params = useParams();
  const router = useRouter();

  const id = Number(params.id);
  const video = videos.find((item) => item.id === id);

  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const revisarSesion = async () => {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
        return;
      }

      setCargando(false);
    };

    revisarSesion();
  }, [router]);

  if (cargando) {
    return (
      <main className="min-h-screen bg-[#0B1118] text-white flex items-center justify-center px-6">
        <p className="text-zinc-400">Cargando video privado...</p>
      </main>
    );
  }

  if (!video) {
    return (
      <main className="min-h-screen bg-[#0B1118] text-white flex items-center justify-center px-6">
        <section className="max-w-md text-center">
          <h1 className="text-3xl font-bold mb-4">Video no encontrado</h1>
          <p className="text-zinc-400 mb-6">
            El video que intentas abrir no existe en el portal.
          </p>

          <Link
            href="/dashboard"
            className="inline-block rounded-xl bg-[#E85D24] px-6 py-3 font-semibold text-white"
          >
            Volver al dashboard
          </Link>
        </section>
      </main>
    );
  }

  const previousVideo = video.id > 1 ? video.id - 1 : null;
  const nextVideo = video.id < videos.length ? video.id + 1 : null;

  return (
    <main className="min-h-screen bg-[#0B1118] text-white">
      <header className="border-b border-white/10 px-6 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-sm text-[#E85D24] font-semibold">Voz Flow</p>
            <h1 className="text-2xl font-bold">Clase privada</h1>
          </div>

          <Link
            href="/dashboard"
            className="text-sm text-zinc-400 hover:text-white"
          >
            ← Volver a videos
          </Link>
        </div>
      </header>

      <section className="px-6 py-10">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm text-[#E85D24] font-semibold mb-3">
            {video.duracion}
          </p>

          <h2 className="text-4xl font-bold mb-4">{video.titulo}</h2>

          <p className="text-zinc-400 mb-8 max-w-2xl">
            {video.descripcion}
          </p>

          <div className="aspect-video rounded-2xl border border-white/10 bg-black/50 overflow-hidden mb-8 flex items-center justify-center">
            {video.videoUrl ? (
              <iframe
                src={video.videoUrl}
                className="w-full h-full"
                allowFullScreen
              />
            ) : (
              <div className="text-center px-6">
                <p className="text-xl font-semibold mb-2">
                  Video pendiente de subir
                </p>
                <p className="text-zinc-500">
                  Luego conectaremos aquí el archivo real de este video.
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4">
            {previousVideo ? (
              <Link
                href={`/videos/${previousVideo}`}
                className="rounded-xl border border-white/10 px-5 py-3 text-zinc-300 hover:bg-white/5"
              >
                ← Video anterior
              </Link>
            ) : (
              <div />
            )}

            {nextVideo ? (
              <Link
                href={`/videos/${nextVideo}`}
                className="rounded-xl bg-[#E85D24] px-5 py-3 font-semibold text-white"
              >
                Siguiente video →
              </Link>
            ) : (
              <Link
                href="/dashboard"
                className="rounded-xl bg-[#E85D24] px-5 py-3 font-semibold text-white"
              >
                Finalizar
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}