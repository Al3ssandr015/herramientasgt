import VatCalculatorForm from "./VatCalculatorForm";

export default function VatCalculator() {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border bg-white p-8 shadow-lg">
      <h2 className="mb-6 text-3xl font-bold">
        Calculadora de IVA Guatemala
      </h2>

      <VatCalculatorForm />
    </div>
  );
}