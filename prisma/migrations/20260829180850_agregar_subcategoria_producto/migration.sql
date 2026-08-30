-- AlterTable
ALTER TABLE "Producto" ADD COLUMN     "subcategoria" TEXT;

-- CreateIndex
CREATE INDEX "Producto_categoria_subcategoria_idx" ON "Producto"("categoria", "subcategoria");
