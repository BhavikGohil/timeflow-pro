-- AlterTable
ALTER TABLE "tasks" ADD COLUMN     "isMilestone" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "milestoneOrder" INTEGER;

-- CreateIndex
CREATE INDEX "tasks_projectId_isMilestone_idx" ON "tasks"("projectId", "isMilestone");

-- CreateIndex
CREATE INDEX "tasks_isMilestone_idx" ON "tasks"("isMilestone");
