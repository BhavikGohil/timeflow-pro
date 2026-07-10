/*
  Warnings:

  - The values [COMMENT_ADDED,ATTACHMENT_ADDED,TIMESHEET_SUBMITTED,TIMESHEET_APPROVED,INVOICE_CREATED,REPORT_EXPORTED,TASK_DELETED,PROJECT_ARCHIVED] on the enum `ProjectActivityType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ProjectActivityType_new" AS ENUM ('PROJECT_CREATED', 'PROJECT_UPDATED', 'TASK_CREATED', 'TASK_UPDATED', 'TASK_COMPLETED', 'MEMBER_ADDED', 'MEMBER_REMOVED', 'DOCUMENT_UPLOADED', 'DOCUMENT_DELETED');
ALTER TABLE "project_activities" ALTER COLUMN "type" TYPE "ProjectActivityType_new" USING ("type"::text::"ProjectActivityType_new");
ALTER TYPE "ProjectActivityType" RENAME TO "ProjectActivityType_old";
ALTER TYPE "ProjectActivityType_new" RENAME TO "ProjectActivityType";
DROP TYPE "public"."ProjectActivityType_old";
COMMIT;
