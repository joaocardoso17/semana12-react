import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="grid min-h-[65vh] items-center gap-10 py-10 md:grid-cols-[1.15fr_0.85fr]">
      <div>
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-800">
          <span className="size-2 rounded-full bg-teal-500" />
          Navegação fluida com React Router
        </p>
        <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          Um caminho mais simples para{" "}
          <span className="text-teal-700">explorar.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
          Conheça uma pequena coleção de ideias e veja como uma aplicação React
          pode navegar entre páginas sem interromper a experiência.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/itens"
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Explorar listagem <span aria-hidden="true">→</span>
          </Link>
          <span className="text-sm text-slate-500">3 ideias para descobrir</span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -left-5 top-8 size-24 rounded-full bg-amber-200/70 blur-2xl" />
        <div className="absolute -right-4 bottom-8 size-28 rounded-full bg-teal-200/80 blur-2xl" />
        <div className="relative rounded-[2rem] border border-white bg-white p-3 shadow-xl shadow-slate-200/70">
          <div className="flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-teal-200 via-emerald-100 to-amber-100 p-7">
            <div className="flex items-center justify-between text-sm font-medium text-slate-700">
              <span>Roteiro da semana</span>
              <span className="rounded-full bg-white/70 px-3 py-1">01 / 03</span>
            </div>
            <div>
              <span aria-hidden="true" className="text-6xl">
                ☼
              </span>
              <p className="mt-3 text-2xl font-semibold tracking-tight">
                Mais espaço para o que inspira.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-4">
            <span className="grid size-10 place-items-center rounded-full bg-slate-100 text-lg">
              ✦
            </span>
            <div>
              <p className="text-sm font-semibold">Descubra no seu ritmo</p>
              <p className="text-xs text-slate-500">Sem recarregar a página</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
