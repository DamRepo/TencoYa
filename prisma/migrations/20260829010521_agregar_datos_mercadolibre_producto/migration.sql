-- AlterTable
ALTER TABLE "Producto" ADD COLUMN     "mlCategoryId" TEXT,
ADD COLUMN     "mlItemId" TEXT,
ADD COLUMN     "mlSellerId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Producto_mlItemId_key" ON "Producto"("mlItemId");
