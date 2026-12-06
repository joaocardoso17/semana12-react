import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Listing() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            A coleção
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Ideias para explorar
          </h1>
          <p className="mt-4 max-w-xl leading-7 text-slate-600">
            Escolha um cartão para abrir os detalhes. Cada endereço tem um ID
            próprio, como <code className="text-slate-800">/item/1</code>.
          </p>
        </div>
        <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
          {items.length} itens
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/70"
          >
            <div
              className={`flex aspect-[1.55/1] items-center justify-center bg-gradient-to-br ${item.color}`}
            >
              <span
                aria-hidden="true"
                className="text-7xl font-light text-slate-800/70 transition-transform group-hover:scale-110"
              >
                {item.symbol}
              </span>
              <span className="absolute" />
            </div>
            <div className="p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  {item.category}
                </span>
                <span className="text-xs text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="text-xl font-semibold tracking-tight">
                {item.title}
              </h2>
              <p className="mt-2 min-h-14 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
              <Link
                to={`/item/${item.id}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
              >
                Ver detalhes <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
