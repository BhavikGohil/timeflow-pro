import { UserRole } from "@prisma/client";

const {
  ADMIN,
  FINANCE_MANAGER,
  PROJECT_MANAGER,
  TEAM_LEAD,
  EMPLOYEE,
} = UserRole;

export const permissions = {
  users: {
    view: [
      ADMIN,
      FINANCE_MANAGER,
      PROJECT_MANAGER,
      TEAM_LEAD,
    ],

    create: [ADMIN],

    update: [ADMIN],

    delete: [ADMIN],

    export: [
      ADMIN,
      FINANCE_MANAGER,
    ],

    activity: [
      ADMIN,
      PROJECT_MANAGER,
    ],

    audit: [ADMIN],
  },

departments: {
  view: [
    ADMIN,
    FINANCE_MANAGER,
    PROJECT_MANAGER,
    TEAM_LEAD,
  ],

  create: [ADMIN],

  update: [ADMIN],

  delete: [ADMIN],

  export: [
    ADMIN,
    FINANCE_MANAGER,
  ],

  activity: [
    ADMIN,
    PROJECT_MANAGER,
  ],

  audit: [ADMIN],
},

  projects: {
    manage: [ADMIN, PROJECT_MANAGER],

    view: [
      ADMIN,
      PROJECT_MANAGER,
      TEAM_LEAD,
      EMPLOYEE,
    ],
  },

  tasks: {
    manage: [
      ADMIN,
      PROJECT_MANAGER,
      TEAM_LEAD,
    ],

    view: [
      ADMIN,
      PROJECT_MANAGER,
      TEAM_LEAD,
      EMPLOYEE,
    ],
  },

  timesheets: {
    approve: [
      ADMIN,
      PROJECT_MANAGER,
      TEAM_LEAD,
    ],

    viewAll: [
      ADMIN,
      FINANCE_MANAGER,
      PROJECT_MANAGER,
    ],

    viewTeam: [
      ADMIN,
      FINANCE_MANAGER,
      PROJECT_MANAGER,
      TEAM_LEAD,
    ],
  },

  reports: {
    viewAll: [ADMIN],

    finance: [
      ADMIN,
      FINANCE_MANAGER,
    ],

    team: [
      ADMIN,
      FINANCE_MANAGER,
      PROJECT_MANAGER,
      TEAM_LEAD,
    ],
  },

  billing: {
    view: [
      ADMIN,
      FINANCE_MANAGER,
    ],

    manage: [
      ADMIN,
      FINANCE_MANAGER,
    ],
  },

  approvals: {
    manage: [
      ADMIN,
      PROJECT_MANAGER,
      TEAM_LEAD,
    ],
  },

  settings: {
    access: [ADMIN],
  },

  auditLog: {
    view: [ADMIN],
  },
} as const;