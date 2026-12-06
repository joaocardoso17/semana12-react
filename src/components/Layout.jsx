import { NavLink, Outlet } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
    isActive
      ? "bg-slate-900 text-white"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
  }`;

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="fixed inset-x-0 top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8"
        >
          <NavLink
            to="/"
            end
            aria-label="Rotas em React — página inicial"
            className="flex shrink-0 items-center gap-2 font-bold tracking-tight"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-teal-600 text-lg text-white">
              r.
            </span>
            <span className="hidden sm:inline">Rotas em React</span>
          </NavLink>

          <div className="flex items-center gap-1">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/itens" className={linkClass}>
              Listagem
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="mx-auto min-h-screen max-w-6xl px-5 pb-16 pt-24 sm:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>Feito para praticar navegação com React Router.</span>
          <span>Uma página por vez, sem recarregar o navegador.</span>
        </div>
      </footer>
    </div>
  );
}
