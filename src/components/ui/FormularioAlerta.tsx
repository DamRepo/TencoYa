"use client";

import { useState } from "react";

type Estado = "idle" | "enviando" | "exito" | "error";

export default function FormularioAlerta() {
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState<Estado>("idle");
  const [mensajeError, setMensajeError] = useState("");

  async function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setEstado("enviando");
    setMensajeError("");

    try {
      const respuesta = await fetch("/api/suscriptores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        setMensajeError(datos?.error ?? "No pudimos activar la alerta. Probá de nuevo.");
        setEstado("error");
        return;
      }

      setEstado("exito");
      setEmail("");
    } catch {
      setMensajeError("No pudimos activar la alerta. Probá de nuevo.");
      setEstado("error");
    }
  }

  if (estado === "exito") {
    return (
      <div className="flex items-center justify-center gap-2 bg-exito/10 text-exito font-semibold px-4 py-3 rounded-lg text-sm">
        <span>✓</span>
        <span>¡Listo! Te vamos a avisar cuando baje el precio.</span>
      </div>
    );
  }

  return (
    <form onSubmit={manejarEnvio} className="flex flex-col gap-2">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          placeholder="tu@email.com"
          className="flex-1 px-4 py-3 rounded-lg bg-fondo-secundario border border-borde text-texto outline-none text-sm placeholder:text-texto-secundario"
        />
        <button
          type="submit"
          disabled={estado === "enviando"}
          className="bg-gradient-to-r from-acento to-violeta text-fondo font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm whitespace-nowrap disabled:opacity-60"
        >
          {estado === "enviando" ? "Activando..." : "Activar alerta"}
        </button>
      </div>
      {estado === "error" && (
        <p className="w-fit bg-error/10 text-error text-sm font-semibold px-3 py-1.5 rounded-lg">
          {mensajeError}
        </p>
      )}
    </form>
  );
}
