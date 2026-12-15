-- AlterTable
ALTER TABLE "Request" ADD COLUMN     "photo" TEXT;

-- CreateIndex
CREATE INDEX "Request_status_idx" ON "Request"("status");

-- CreateIndex
CREATE INDEX "Request_createdAt_idx" ON "Request"("createdAt");
