export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-center">

      <h1 className="text-6xl font-black leading-tight">
        Todas las herramientas
        <span className="text-blue-600"> en un solo lugar.</span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
        Herramientas gratuitas para estudiantes,
        desarrolladores y empresas.
      </p>

      <input
        placeholder="Buscar herramienta..."
        className="mt-10 w-full rounded-xl border p-4 shadow-sm"
      />

    </section>
  );
}