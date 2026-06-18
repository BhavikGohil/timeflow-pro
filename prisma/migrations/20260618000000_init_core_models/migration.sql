-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'FINANCE_MANAGER', 'PROJECT_MANAGER', 'TEAM_LEAD', 'EMPLOYEE');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('ACTIVE', 'ON_HOLD', 'COMPLETED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "TaskStatus" AS ENUM ('TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE');

-- CreateEnum
CREATE TYPE "TaskPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

-- CreateTable
CREATE TABLE "departments" (
    "id"          TEXT         NOT NULL,
    "name"        TEXT         NOT NULL,
    "code"        TEXT         NOT NULL,
    "description" TEXT,
    "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"   TIMESTAMP(3) NOT NULL,
    "deletedAt"   TIMESTAMP(3),
    "createdBy"   TEXT,
    "updatedBy"   TEXT,

    CONSTRAINT "departments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id"           TEXT         NOT NULL,
    "employeeCode" TEXT         NOT NULL,
    "firstName"    TEXT         NOT NULL,
    "lastName"     TEXT         NOT NULL,
    "email"        TEXT         NOT NULL,
    "passwordHash" TEXT         NOT NULL,
    "designation"  TEXT,
    "avatarUrl"    TEXT,
    "role"         "UserRole"   NOT NULL DEFAULT 'EMPLOYEE',
    "status"       "UserStatus" NOT NULL DEFAULT 'ACTIVE',
    "departmentId" TEXT,
    "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"    TIMESTAMP(3) NOT NULL,
    "deletedAt"    TIMESTAMP(3),
    "createdBy"    TEXT,
    "updatedBy"    TEXT,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clients" (
    "id"            TEXT         NOT NULL,
    "name"          TEXT         NOT NULL,
    "contactPerson" TEXT,
    "email"         TEXT,
    "phone"         TEXT,
    "createdAt"     TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"     TIMESTAMP(3) NOT NULL,
    "deletedAt"     TIMESTAMP(3),
    "createdBy"     TEXT,
    "updatedBy"     TEXT,

    CONSTRAINT "clients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id"             TEXT            NOT NULL,
    "projectCode"    TEXT            NOT NULL,
    "name"           TEXT            NOT NULL,
    "description"    TEXT,
    "clientId"       TEXT,
    "estimatedHours" INTEGER,
    "budget"         DECIMAL(12,2),
    "isBillable"     BOOLEAN         NOT NULL DEFAULT true,
    "status"         "ProjectStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt"      TIMESTAMP(3)    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"      TIMESTAMP(3)    NOT NULL,
    "deletedAt"      TIMESTAMP(3),
    "createdBy"      TEXT,
    "updatedBy"      TEXT,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_members" (
    "id"                   TEXT         NOT NULL,
    "projectId"            TEXT         NOT NULL,
    "userId"               TEXT         NOT NULL,
    "allocationPercentage" INTEGER,
    "createdAt"            TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy"            TEXT,

    CONSTRAINT "project_members_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tasks" (
    "id"             TEXT          NOT NULL,
    "projectId"      TEXT          NOT NULL,
    "name"           TEXT          NOT NULL,
    "description"    TEXT,
    "priority"       "TaskPriority" NOT NULL DEFAULT 'MEDIUM',
    "status"         "TaskStatus"  NOT NULL DEFAULT 'TODO',
    "estimatedHours" INTEGER,
    "assignedToId"   TEXT,
    "createdById"    TEXT,
    "createdAt"      TIMESTAMP(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"      TIMESTAMP(3)  NOT NULL,
    "deletedAt"      TIMESTAMP(3),
    "updatedBy"      TEXT,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "departments_code_key"           ON "departments"("code");
CREATE INDEX        "departments_deletedAt_idx"      ON "departments"("deletedAt");

CREATE UNIQUE INDEX "users_employeeCode_key"          ON "users"("employeeCode");
CREATE UNIQUE INDEX "users_email_key"                 ON "users"("email");
CREATE INDEX        "users_email_idx"                 ON "users"("email");
CREATE INDEX        "users_departmentId_idx"          ON "users"("departmentId");
CREATE INDEX        "users_role_idx"                  ON "users"("role");
CREATE INDEX        "users_status_idx"                ON "users"("status");
CREATE INDEX        "users_deletedAt_idx"             ON "users"("deletedAt");

CREATE INDEX        "clients_deletedAt_idx"           ON "clients"("deletedAt");

CREATE UNIQUE INDEX "projects_projectCode_key"        ON "projects"("projectCode");
CREATE INDEX        "projects_clientId_idx"           ON "projects"("clientId");
CREATE INDEX        "projects_status_idx"             ON "projects"("status");
CREATE INDEX        "projects_deletedAt_idx"          ON "projects"("deletedAt");

CREATE UNIQUE INDEX "project_members_projectId_userId_key" ON "project_members"("projectId", "userId");
CREATE INDEX        "project_members_projectId_idx"   ON "project_members"("projectId");
CREATE INDEX        "project_members_userId_idx"      ON "project_members"("userId");

CREATE INDEX        "tasks_projectId_idx"             ON "tasks"("projectId");
CREATE INDEX        "tasks_assignedToId_idx"          ON "tasks"("assignedToId");
CREATE INDEX        "tasks_status_idx"                ON "tasks"("status");
CREATE INDEX        "tasks_deletedAt_idx"             ON "tasks"("deletedAt");

-- AddForeignKey
ALTER TABLE "users"
    ADD CONSTRAINT "users_departmentId_fkey"
    FOREIGN KEY ("departmentId") REFERENCES "departments"("id")
    ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "projects"
    ADD CONSTRAINT "projects_clientId_fkey"
    FOREIGN KEY ("clientId") REFERENCES "clients"("id")
    ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "project_members"
    ADD CONSTRAINT "project_members_projectId_fkey"
    FOREIGN KEY ("projectId") REFERENCES "projects"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "project_members"
    ADD CONSTRAINT "project_members_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "users"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "tasks"
    ADD CONSTRAINT "tasks_projectId_fkey"
    FOREIGN KEY ("projectId") REFERENCES "projects"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "tasks"
    ADD CONSTRAINT "tasks_assignedToId_fkey"
    FOREIGN KEY ("assignedToId") REFERENCES "users"("id")
    ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "tasks"
    ADD CONSTRAINT "tasks_createdById_fkey"
    FOREIGN KEY ("createdById") REFERENCES "users"("id")
    ON DELETE SET NULL ON UPDATE CASCADE;
