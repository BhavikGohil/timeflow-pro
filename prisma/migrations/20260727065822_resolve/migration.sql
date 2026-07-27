-- CreateEnum
CREATE TYPE "TimeApprovalStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- AlterTable
ALTER TABLE "time_entries" ADD COLUMN     "approvalStatus" "TimeApprovalStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "approvedAt" TIMESTAMP(3),
ADD COLUMN     "approvedById" TEXT,
ADD COLUMN     "locked" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "rejectedAt" TIMESTAMP(3),
ADD COLUMN     "rejectionReason" TEXT;

-- CreateIndex
CREATE INDEX "time_entries_approvalStatus_idx" ON "time_entries"("approvalStatus");

-- CreateIndex
CREATE INDEX "time_entries_approvedById_idx" ON "time_entries"("approvedById");

-- CreateIndex
CREATE INDEX "time_entries_createdAt_idx" ON "time_entries"("createdAt");

-- AddForeignKey
ALTER TABLE "time_entries" ADD CONSTRAINT "time_entries_approvedById_fkey" FOREIGN KEY ("approvedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
