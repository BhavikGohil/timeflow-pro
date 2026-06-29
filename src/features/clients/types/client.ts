import type { Client, Prisma } from "@prisma/client";

export interface GetClientsParams {
  page?: number;

  limit?: number;

  search?: string;

  deleted?: boolean;

  sortBy?: string;

  sortOrder?: "asc" | "desc";
}

export type ClientWithProjectCount =
  Prisma.ClientGetPayload<{
    include: {
      _count: {
        select: {
          projects: true;
        };
      };
    };
  }>;

export interface ClientListResponse {
  items: ClientWithProjectCount[];

  pagination: {
    page: number;

    limit: number;

    total: number;

    totalPages: number;
  };
}

export type ClientDetails = ClientWithProjectCount;

export interface CreateClientRequest {
  name: string;

  contactPerson?: string;

  email?: string;

  phone?: string;
}

export interface UpdateClientRequest {
  name?: string;

  contactPerson?: string;

  email?: string;

  phone?: string;
}

export interface BulkDeleteClientRequest {
  ids: string[];
}

export interface BulkDeleteClientResponse {
  deleted: number;

  skipped: number;

  skippedIds: string[];
}

export type ClientFormValues = CreateClientRequest;

export type ClientTableItem = ClientWithProjectCount;

export type ClientOption = Pick<Client, "id" | "name">;

