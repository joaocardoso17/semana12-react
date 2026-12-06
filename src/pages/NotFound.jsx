import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl py-16 text-center sm:py-24">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
        Erro 404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        Esta página não existe.
      </h1>
      <p className="mt-4 text-slate-600">
        Confira o endereço ou volte para a página inicial.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
      >
        Ir para Home
      </Link>
    </section>
  );
}
