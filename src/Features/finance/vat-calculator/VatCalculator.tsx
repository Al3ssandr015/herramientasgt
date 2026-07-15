import { useState } from "react";
import {
  calculateFromSubtotal,
  calculateFromTotal,
} from "./utils/vat";

import { formatCurrency } from "./utils/currency";

export default function VatCalculator() {
  const [mode, setMode] = useState<"subtotal" | "total">("subtotal");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<any>(null);

  function calculate() {
    const value = Number(amount);

    if (isNaN(value) || value <= 0) {
      return;
    }

    if (mode === "subtotal") {
      setResult(calculateFromSubtotal(value));
    } else {
      setResult(calculateFromTotal(value));
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold">
        Calculadora de IVA Guatemala
      </h2>

      <p className="mt-2 text-slate-500">
        Calcula el IVA del 12%.
      </p>

      <div className="mt-8 space-y-5">

        <div className="flex gap-6">

          <label className="flex items-center gap-2">

            <input
              type="radio"
              checked={mode === "subtotal"}
              onChange={() => setMode("subtotal")}
            />

            Agregar IVA

          </label>

          <label className="flex items-center gap-2">

            <input
              type="radio"
              checked={mode === "total"}
              onChange={() => setMode("total")}
            />

            Quitar IVA

          </label>

        </div>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Ingrese el monto"
          className="w-full rounded-xl border p-4"
        />

        <button
          onClick={calculate}
          className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white hover:bg-blue-700"
        >
          Calcular
        </button>

        {result && (
          <div className="rounded-xl bg-slate-100 p-6">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <strong>{formatCurrency(result.subtotal)}</strong>
            </div>

            <div className="mt-2 flex justify-between">
              <span>IVA</span>
              <strong>{formatCurrency(result.vat)}</strong>
            </div>

            <div className="mt-2 flex justify-between border-t pt-3 text-lg font-bold">
              <span>Total</span>
              <strong>{formatCurrency(result.total)}</strong>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}