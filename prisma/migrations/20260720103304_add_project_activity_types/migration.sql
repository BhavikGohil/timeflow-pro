/*
  Warnings:

  - You are about to drop the `task_activities` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ProjectActivityType" ADD VALUE 'TASK_DELETED';
ALTER TYPE "ProjectActivityType" ADD VALUE 'COMMENT_ADDED';
ALTER TYPE "ProjectActivityType" ADD VALUE 'COMMENT_UPDATED';
ALTER TYPE "ProjectActivityType" ADD VALUE 'COMMENT_DELETED';
ALTER TYPE "ProjectActivityType" ADD VALUE 'ATTACHMENT_UPLOADED';
ALTER TYPE "ProjectActivityType" ADD VALUE 'ATTACHMENT_DELETED';
ALTER TYPE "ProjectActivityType" ADD VALUE 'CHECKLIST_UPDATED';

-- DropForeignKey
ALTER TABLE "task_activities" DROP CONSTRAINT "task_activities_taskId_fkey";

-- DropForeignKey
ALTER TABLE "task_activities" DROP CONSTRAINT "task_activities_userId_fkey";

-- DropTable
DROP TABLE "task_activities";

-- CreateTable
CREATE TABLE "TaskActivity" (
    "id" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "TaskActivityType" NOT NULL,
    "field" TEXT,
    "oldValue" TEXT,
    "newValue" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TaskActivity_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "TaskActivity" ADD CONSTRAINT "TaskActivity_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TaskActivity" ADD CONSTRAINT "TaskActivity_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
