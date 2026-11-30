import type { ApiResponse, UserRole } from './auth.types';

export type AccountStatus =
  | 'PENDING_ADMIN_APPROVAL'
  | 'APPROVED'
  | 'REJECTED'
  | 'SUSPENDED';

export type UserFilterRole = UserRole | 'USER';

export interface UserItem {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  nationalId: string;
  jobTitle: string;
  role: UserRole;
  status?: AccountStatus;
  approvedById?: string | null;
  isEmailVerified?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GetAllUsersParams {
  page?: number;
  limit?: number;
  role?: UserFilterRole;
  status?: AccountStatus;
  searchTerm?: string;
}

export interface GetAllUsersData {
  users: UserItem[];
  count: number;
  NumOfPages: number;
}

export type GetAllUsersResponse = ApiResponse<GetAllUsersData>;
export type GetUserByIdResponse = ApiResponse<{ user: UserItem }>;
export type UpdateUserResponse = ApiResponse<{ user: UserItem }>;