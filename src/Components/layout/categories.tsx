import CategoryCard from "../ui/CategoryCard";
import { categories } from "../../data/categories";

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <div className="mb-10">
        <h2 className="text-4xl font-black">
          Explora por categorías
        </h2>

        <p className="mt-3 text-slate-500">
          Encuentra la herramienta que necesitas.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            {...category}
          />
        ))}
      </div>

    </section>
  );
}