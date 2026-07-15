import ToolCard from "../ui/ToolCard";
import { popularTools } from "../../data/tools";

export default function PopularTools() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-10">
        <h2 className="text-4xl font-black">
          Herramientas populares
        </h2>

        <p className="mt-3 text-slate-500">
          Las herramientas más utilizadas por nuestros usuarios.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {popularTools.map((tool) => (
          <ToolCard key={tool.id} {...tool} />
        ))}
      </div>
    </section>
  );
}