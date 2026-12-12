export interface UserManagement {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface CreateManagerRequest {
  name: string;
  email: string;
  password: string;
}

export interface UpdateUserRoleRequest {
  role: string;
}

export interface UpdateUserStatusRequest {
  isActive: boolean;
}

export interface ApiResponse<T> {
  message: string;
  data: T;
}
