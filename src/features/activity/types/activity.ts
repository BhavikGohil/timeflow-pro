export interface ActivityLog {
  id: string;

  userId: string | null;

  entityType: string;

  entityId: string | null;

  action: string;

  description: string;

  createdAt: string;

  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
}

export interface ActivityResponse {
  items: ActivityLog[];

  total: number;

  page: number;

  limit: number;

  totalPages: number;
}