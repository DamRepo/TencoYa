import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";

const SECCIONES = [
  {
    titulo: "1. ¿Qué es TecnoYa?",
    texto:
      "TecnoYa.com.ar es un sitio de comparación de precios y recomendaciones de productos para el hogar en Argentina. No somos una tienda — redirigimos a Mercado Libre donde se concreta la compra.",
  },
  {
    titulo: "2. Programa de afiliados",
    texto:
      "Somos afiliados de Mercado Libre Argentina. Esto significa que cuando hacés clic en un enlace de nuestro sitio y realizás una compra, podemos recibir una comisión. Esto no afecta el precio que pagás ni nuestra objetividad al recomendar productos.",
  },
  {
    titulo: "3. Precios y disponibilidad",
    texto:
      "Los precios mostrados son orientativos y pueden diferir del precio final en Mercado Libre. Te recomendamos verificar el precio actualizado antes de comprar.",
  },
  {
    titulo: "4. Puntajes y recomendaciones",
    texto:
      "Los puntajes editoriales son elaborados por nuestro equipo en base a especificaciones técnicas, precio, cantidad de ventas y opiniones de compradores. Son orientativos y no garantizan satisfacción.",
  },
  {
    titulo: "5. Contacto",
    texto: "Consultas: contacto@tecnoya.com.ar",
  },
];

export default function PaginaTerminos() {
  return (
    <>
      <Encabezado />

      <main className="flex-1 bg-white">
        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-[#1E3A5F] mb-10">Términos y Condiciones</h1>

            <div className="flex flex-col gap-8">
              {SECCIONES.map((seccion) => (
                <div key={seccion.titulo}>
                  <h2 className="text-lg font-semibold text-[#1E3A5F] mb-2">{seccion.titulo}</h2>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{seccion.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
