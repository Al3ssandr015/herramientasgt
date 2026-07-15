type Props = {
  title: string;
  tools: number;
  color: string;
  icon: React.ElementType;
};

export default function CategoryCard({
  title,
  tools,
  color,
  icon: Icon,
}: Props) {
  return (
    <div className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className={`mb-5 inline-flex rounded-xl p-4 ${color}`}>
        <Icon size={30} />
      </div>

      <h3 className="text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-slate-500">
        {tools} herramientas
      </p>
    </div>
  );
}