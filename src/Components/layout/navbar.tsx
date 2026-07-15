import { Menu, Wrench } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-blue-600 p-2">
            <Wrench className="h-5 w-5 text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">
              HerramientasGT
            </h1>
            <p className="-mt-1 text-xs text-slate-500">
              Gratis para todos
            </p>
          </div>
        </a>

        {/* Menú escritorio */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Inicio
          </a>

          <a
            href="#"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Categorías
          </a>

          <a
            href="#"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Herramientas
          </a>

          <a
            href="#"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Acerca
          </a>
        </nav>

        {/* Botones */}
        <div className="flex items-center gap-3">
          <button className="hidden rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition hover:bg-slate-100 md:block">
            GitHub
          </button>

          <button className="rounded-lg p-2 transition hover:bg-slate-100 md:hidden">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}