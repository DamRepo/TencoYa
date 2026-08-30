"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PaginaLoginAdmin() {
  const router = useRouter();
  const [secreto, setSecreto] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setCargando(true);
    setError("");

    try {
      const respuesta = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secreto }),
      });

      if (!respuesta.ok) {
        const datos = await respuesta.json().catch(() => null);
        setError(datos?.error ?? "Contraseña incorrecta.");
        setCargando(false);
        return;
      }

      const destino = new URLSearchParams(window.location.search).get("redirect");
      router.push(destino && destino.startsWith("/admin") ? destino : "/admin/cargar-producto");
      router.refresh();
    } catch {
      setError("No se pudo contactar al servidor. Probá de nuevo.");
      setCargando(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-fondo px-4">
      <form
        onSubmit={manejarEnvio}
        className="w-full max-w-sm bg-card border border-borde rounded-2xl p-8 flex flex-col gap-4"
      >
        <div>
          <h1 className="text-lg font-bold text-texto">Acceso administrador</h1>
          <p className="text-sm text-texto-secundario">Panel interno de TecnoYa.</p>
        </div>

        <input
          type="password"
          required
          autoFocus
          value={secreto}
          onChange={(evento) => setSecreto(evento.target.value)}
          placeholder="Contraseña"
          className="bg-fondo-secundario border border-borde rounded-lg px-4 py-2.5 text-sm text-texto outline-none focus:border-azul"
        />

        {error && (
          <p className="text-sm text-error bg-error/10 px-3 py-2 rounded-lg">{error}</p>
        )}

        <button
          type="submit"
          disabled={cargando}
          className="bg-azul text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-cian hover:text-fondo transition-colors disabled:opacity-60"
        >
          {cargando ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}
