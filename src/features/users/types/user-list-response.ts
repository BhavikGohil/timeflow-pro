import { User } from "./user.type";

export interface UserListResponse {
  items: User[];
  total: number;
  page: number;
  limit: number;
}