import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  title: string;
  description: string;
  slug: string;
  icon: React.ElementType;
  color: string;
};

export default function ToolCard({
  title,
  description,
  slug,
  icon: Icon,
  color,
}: Props) {
  return (
    <Link
      to={`/${slug}`}
      className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div
        className={`mb-5 inline-flex rounded-xl p-4 ${color}`}
      >
        <Icon size={30} />
      </div>

      <h3 className="text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-slate-500">
        {description}
      </p>

      <div className="mt-6 flex items-center gap-2 font-semibold text-blue-600">
        Abrir
        <ArrowRight
          size={18}
          className="transition group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}