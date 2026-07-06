import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B1118] text-white">
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="inline-block mb-5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
            Portal privado de capacitación
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Centro de videos y recursos de{" "}
            <span className="text-[#E85D24]">Voz Flow</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-300 mb-10">
            Accede a una biblioteca privada de videos, guías y materiales
            organizados por secciones. Solo usuarios autorizados pueden ingresar
            al contenido.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="bg-[#E85D24] text-white px-7 py-4 rounded-xl font-semibold hover:opacity-90 transition"
            >
              Ingresar al portal
            </Link>

            <a
              href="#contenido"
              className="border border-white/15 px-7 py-4 rounded-xl font-semibold text-zinc-200 hover:bg-white/5 transition"
            >
              Ver qué incluye
            </a>
          </div>
        </div>
      </section>

      <section id="contenido" className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-[#E85D24] font-semibold mb-3">01</p>
            <h2 className="text-2xl font-bold mb-3">Videos privados</h2>
            <p className="text-zinc-400">
              Organiza tus videos por módulos, clases o secciones internas para
              que el acceso se vea claro y profesional.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-[#E85D24] font-semibold mb-3">02</p>
            <h2 className="text-2xl font-bold mb-3">Acceso con correo</h2>
            <p className="text-zinc-400">
              Solo las personas autorizadas podrán entrar al portal usando su
              correo y contraseña.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-[#E85D24] font-semibold mb-3">03</p>
            <h2 className="text-2xl font-bold mb-3">Contenido por usuario</h2>
            <p className="text-zinc-400">
              Más adelante podrás decidir qué secciones ve cada cliente, equipo
              o empresa.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}