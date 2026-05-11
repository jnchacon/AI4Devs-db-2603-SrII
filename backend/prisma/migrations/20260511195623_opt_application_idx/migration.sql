-- DropIndex
DROP INDEX "Application_status_idx";

-- CreateIndex
CREATE INDEX "Application_status_candidateId_applicationDate_idx" ON "Application"("status", "candidateId", "applicationDate" DESC);
