import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pb-24 pt-36">
      <div className="wrap max-w-2xl text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Error 404 · Página no encontrada
        </p>
        <h1 className="ravel-h mt-4 text-5xl sm:text-7xl">Fuera de rango.</h1>
        <p className="mt-5 text-base leading-relaxed text-[#100d0c]/80">
          La URL que buscas no existe o fue movida. Puedes volver al inicio, filtrar tu balanza en
          el selector interactivo o consultar todas las guías activas.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn text-base">
            Volver a Inicio
          </Link>
          <Link href="/selector/" className="more">
            Abrir Selector de Balanzas
          </Link>
        </div>
      </div>
    </section>
  );
}
