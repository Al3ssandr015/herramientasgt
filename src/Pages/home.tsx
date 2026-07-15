import Navbar from "../Components/layout/navbar";
import { Search, ArrowRight } from "lucide-react";
import PopularTools from "../Components/layout/populartools";
import Categories from "../Components/layout/categories";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        Más de 100 herramientas gratuitas
          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight text-slate-900 md:text-7xl">
            Todas las herramientas
            <br />

            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              que necesitas.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-slate-600">
            Calculadoras, convertidores, herramientas para PDF,
            programación, estudiantes e inteligencia artificial.
            Todo gratis y desde un solo lugar.
          </p>

          <div className="mt-12 flex w-full max-w-3xl items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">

            <Search className="ml-4 text-slate-400" />

            <input
              placeholder="Buscar una herramienta..."
              className="flex-1 bg-transparent px-4 py-3 outline-none"
            />

            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
              Buscar
              <ArrowRight size={18} />
            </button>

          </div>

          <div className="mt-14 grid grid-cols-3 gap-10">

            <div>
              <h2 className="text-3xl font-bold text-blue-600">
                100+
              </h2>

              <p className="text-slate-500">
                Herramientas
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-600">
                Gratis
              </h2>

              <p className="text-slate-500">
                Sin registro
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-600">
                24/7
              </h2>

              <p className="text-slate-500">
                Disponible
              </p>
            </div>

          </div>

        </section>

        <PopularTools />
        <Categories />
      </main>
    </>
  );
}