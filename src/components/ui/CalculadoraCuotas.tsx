"use client";

import { useState } from "react";

interface CalculadoraCuotasProps {
  precioBase: number;
}

type PlanCuotas = {
  cuotas: number;
  etiqueta: string;
  tna: number;
};

const PLANES_CUOTAS: PlanCuotas[] = [
  { cuotas: 1, etiqueta: "Contado", tna: 0 },
  { cuotas: 3, etiqueta: "3 cuotas s/interés", tna: 0 },
  { cuotas: 6, etiqueta: "6 cuotas s/interés", tna: 0 },
  { cuotas: 12, etiqueta: "12 cuotas s/interés", tna: 0 },
  { cuotas: 18, etiqueta: "18 cuotas", tna: 120 },
  { cuotas: 24, etiqueta: "24 cuotas", tna: 160 },
  { cuotas: 36, etiqueta: "36 cuotas", tna: 210 },
];

function formatearPrecio(precio: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(precio);
}

function calcularCuotaMensual(precioBase: number, plan: PlanCuotas): number {
  if (plan.cuotas === 1) return precioBase;

  const tasaMensual = plan.tna / 100 / 12;

  if (tasaMensual === 0) return precioBase / plan.cuotas;

  return (
    (precioBase * tasaMensual) / (1 - Math.pow(1 + tasaMensual, -plan.cuotas))
  );
}

export default function CalculadoraCuotas({ precioBase }: CalculadoraCuotasProps) {
  const [indicePlan, setIndicePlan] = useState(0);

  const planActual = PLANES_CUOTAS[indicePlan];
  const cuotaMensual = calcularCuotaMensual(precioBase, planActual);
  const totalPagar = cuotaMensual * planActual.cuotas;
  const diferencia = totalPagar - precioBase;
  const porcentajeDiferencia = (diferencia / precioBase) * 100;
  const sinInteres = planActual.tna === 0;

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
      <h3 className="text-lg font-bold text-[#1E3A5F] mb-4">Calculá tus cuotas</h3>

      <label className="block text-sm font-medium text-[#6B7280] mb-2">
        Elegí tu plan de pago
      </label>
      <select
        value={indicePlan}
        onChange={(evento) => setIndicePlan(Number(evento.target.value))}
        className="w-full bg-[#F7F9FC] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-sm font-semibold text-[#1E3A5F] outline-none mb-5"
      >
        {PLANES_CUOTAS.map((plan, indice) => (
          <option key={plan.cuotas} value={indice}>
            {plan.etiqueta}
          </option>
        ))}
      </select>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="bg-[#F7F9FC] rounded-lg p-4">
          <p className="text-xs text-[#6B7280] mb-1">
            {planActual.cuotas === 1 ? "Pagás" : "Cuota mensual"}
          </p>
          <p className="text-xl font-bold text-[#1E3A5F] tabular-nums">
            {formatearPrecio(cuotaMensual)}
          </p>
        </div>
        <div className="bg-[#F7F9FC] rounded-lg p-4">
          <p className="text-xs text-[#6B7280] mb-1">Total a pagar</p>
          <p className="text-xl font-bold text-[#1E3A5F] tabular-nums">
            {formatearPrecio(totalPagar)}
          </p>
        </div>
      </div>

      {sinInteres ? (
        <div
          className="flex items-center gap-2 text-sm font-semibold px-4 py-3 rounded-lg"
          style={{ color: "#0E9F6E", backgroundColor: "rgba(14,159,110,0.1)" }}
        >
          <span>✓</span>
          <span>Sin recargo</span>
        </div>
      ) : (
        <div
          className="flex items-center gap-2 text-sm font-semibold px-4 py-3 rounded-lg"
          style={{ color: "#E02424", backgroundColor: "rgba(224,36,36,0.1)" }}
        >
          <span>⚠</span>
          <span>
            Pagás {formatearPrecio(diferencia)} de más que al contado (
            {porcentajeDiferencia.toFixed(1)}%)
          </span>
        </div>
      )}
    </div>
  );
}
