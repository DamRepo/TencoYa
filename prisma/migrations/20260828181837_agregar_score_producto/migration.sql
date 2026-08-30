-- AlterTable
ALTER TABLE "Producto" ADD COLUMN     "score" DOUBLE PRECISION,
ADD COLUMN     "scoreCalculadoEn" TIMESTAMP(3),
ADD COLUMN     "scoreDesglose" JSONB;
