-- CreateTable
CREATE TABLE "EnvioDiagnostico" (
    "id" TEXT NOT NULL,
    "cpu" TEXT NOT NULL,
    "gpu" TEXT NOT NULL,
    "ramGb" INTEGER NOT NULL,
    "tipoAlmacenamiento" TEXT NOT NULL,
    "capacidadGb" INTEGER NOT NULL,
    "perfilUso" TEXT,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EnvioDiagnostico_pkey" PRIMARY KEY ("id")
);
