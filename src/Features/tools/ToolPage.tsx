import { useParams } from "react-router-dom";
import VatCalculator from "../finance/vat-calculator";
import { popularTools } from "../../data/tools";

export default function ToolPage() {
  const { slug } = useParams();

  const tool = popularTools.find(
    (item) => item.slug === slug
  );

  if (!tool) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-3xl font-bold">
          Herramienta no encontrada
        </h1>
      </div>
    );
  }

  const Icon = tool.icon;

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <div className={`inline-flex rounded-xl p-4 ${tool.color}`}>
        <Icon size={40} />
      </div>

      <h1 className="mt-6 text-5xl font-black">
        {tool.title}
      </h1>

      <p className="mt-4 text-lg text-slate-600">
        {tool.description}
      </p>
      <div className="mt-12">
  {tool.slug === "calculadora-iva" ? (
    <VatCalculator />
  ) : (
    <div className="rounded-2xl border bg-white p-8 shadow">
      Próximamente esta herramienta estará disponible.
    </div>
  )}
</div>
    </main>
  );
}




