import { useState } from "react";

export default function VatCalculatorForm() {
  const [amount, setAmount] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block font-medium">
          Monto
        </label>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Ej. 100"
          className="w-full rounded-xl border p-4"
        />
      </div>

      <button
        className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white hover:bg-blue-700"
      >
        Calcular IVA
      </button>
    </div>
  );
}