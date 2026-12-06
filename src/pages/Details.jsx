import { Link, useParams } from "react-router-dom";
import { items } from "../data/items.js";

export default function Details() {
  const { id } = useParams();
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return (
      <section className="mx-auto max-w-2xl py-16 text-center sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
          Item não encontrado
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Não encontramos esse detalhe.
        </h1>
        <p className="mt-4 text-slate-600">
          O ID <code className="text-slate-900">{id}</code> não corresponde a
          nenhum item desta coleção.
        </p>
        <Link
          to="/itens"
          className="mt-8 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Voltar para a listagem
        </Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-3xl py-8 sm:py-12">
      <Link
        to="/itens"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-700"
      >
        <span aria-hidden="true">←</span> Voltar para a listagem
      </Link>

      <div
        className={`mt-8 grid aspect-[1.8/1] place-items-center rounded-3xl bg-gradient-to-br ${item.color}`}
      >
        <span aria-hidden="true" className="text-8xl font-light text-slate-800/70">
          {item.symbol}
        </span>
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
          {item.category} · Item {id}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {item.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          {item.description}
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm font-semibold">Parâmetro capturado pela URL</p>
          <p className="mt-2 font-mono text-sm text-slate-600">
            useParams() → id: &quot;{id}&quot;
          </p>
        </div>
      </div>
    </article>
  );
}
