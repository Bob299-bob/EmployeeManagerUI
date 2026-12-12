import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  UserManagement,
  CreateManagerRequest,
  UpdateUserRoleRequest,
  UpdateUserStatusRequest,
  ApiResponse,
} from '../../models/user-management.model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserManagementService {
  private readonly apiUrl = `${environment.apiUrl}/UserManagement`;

  constructor(private http: HttpClient) {}

  // Get all users
  getAllUsers(): Observable<UserManagement[]> {
    return this.http.get<UserManagement[]>(`${this.apiUrl}/users`);
  }

  // Get all Managers
  getManagers(): Observable<UserManagement[]> {
    return this.http.get<UserManagement[]>(`${this.apiUrl}/managers`);
  }

  // Get all Employee accounts
  getEmployees(): Observable<UserManagement[]> {
    return this.http.get<UserManagement[]>(`${this.apiUrl}/employees`);
  }

  // Create Manager account
  createManager(request: CreateManagerRequest): Observable<ApiResponse<UserManagement>> {
    return this.http.post<ApiResponse<UserManagement>>(`${this.apiUrl}/managers`, request);
  }

  // Update user role
  updateUserRole(
    userId: number,
    request: UpdateUserRoleRequest,
  ): Observable<ApiResponse<UserManagement>> {
    return this.http.put<ApiResponse<UserManagement>>(
      `${this.apiUrl}/users/${userId}/role`,
      request,
    );
  }

  // Activate or deactivate user
  updateUserStatus(
    userId: number,
    request: UpdateUserStatusRequest,
  ): Observable<ApiResponse<UserManagement>> {
    return this.http.put<ApiResponse<UserManagement>>(
      `${this.apiUrl}/users/${userId}/status`,
      request,
    );
  }
}
