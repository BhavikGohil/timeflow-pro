/*
  Warnings:

  - You are about to drop the column `updatedBy` on the `tasks` table. All the data in the column will be lost.

*/
-- AlterEnum
ALTER TYPE "ProjectActivityType" ADD VALUE 'TASK_MOVED';

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "TaskActivityType" ADD VALUE 'TASK_MOVED';
ALTER TYPE "TaskActivityType" ADD VALUE 'ASSIGNEE_CHANGED';
ALTER TYPE "TaskActivityType" ADD VALUE 'CHECKLIST_UPDATED';
ALTER TYPE "TaskActivityType" ADD VALUE 'MILESTONE_CREATED';
ALTER TYPE "TaskActivityType" ADD VALUE 'MILESTONE_COMPLETED';

-- DropIndex
DROP INDEX "tasks_displayOrder_idx";

-- DropIndex
DROP INDEX "tasks_isMilestone_idx";

-- DropIndex
DROP INDEX "tasks_status_idx";

-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "endDate" TIMESTAMP(3),
ADD COLUMN     "startDate" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "tasks" DROP COLUMN "updatedBy",
ADD COLUMN     "updatedById" TEXT;

-- CreateIndex
CREATE INDEX "tasks_projectId_status_displayOrder_idx" ON "tasks"("projectId", "status", "displayOrder");

-- CreateIndex
CREATE INDEX "tasks_updatedById_idx" ON "tasks"("updatedById");

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
