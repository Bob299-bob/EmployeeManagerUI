import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserManagementService } from '../../../core/services/user-management.service';
import { ToastService } from '../../../core/services/toast.service';

import { UserManagement, CreateManagerRequest } from '../../../models/user-management.model';

type UserFilter = 'All' | 'Manager' | 'Employee';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css',
})
export class UserManagementComponent implements OnInit {
  users: UserManagement[] = [];
  filteredUsers: UserManagement[] = [];

  selectedFilter: UserFilter = 'All';

  loading = false;
  submitting = false;

  showCreateForm = false;

  managerForm: CreateManagerRequest = {
    name: '',
    email: '',
    password: '',
  };

  constructor(
    private userService: UserManagementService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  // Load all users
  loadUsers(): void {
    this.loading = true;

    this.userService.getAllUsers().subscribe({
      next: (response) => {
        this.users = response;
        this.applyFilter();
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;

        this.toastService.error(error.error?.message || 'Unable to load users. Please try again.');
      },
    });
  }

  // Apply role filter
  applyFilter(): void {
    if (this.selectedFilter === 'All') {
      this.filteredUsers = [...this.users];
    } else {
      this.filteredUsers = this.users.filter((user) => user.role === this.selectedFilter);
    }
  }

  // Change filter
  changeFilter(filter: UserFilter): void {
    this.selectedFilter = filter;
    this.applyFilter();
  }

  // Open/close Manager form
  toggleCreateForm(): void {
    this.showCreateForm = !this.showCreateForm;
  }

  // Create Manager account
  createManager(): void {
    if (
      !this.managerForm.name.trim() ||
      !this.managerForm.email.trim() ||
      !this.managerForm.password
    ) {
      this.toastService.warning('Please fill in all fields.');
      return;
    }

    if (this.managerForm.password.length < 8) {
      this.toastService.warning('Password must contain at least 8 characters.');
      return;
    }

    this.submitting = true;

    this.userService
      .createManager({
        name: this.managerForm.name.trim(),
        email: this.managerForm.email.trim(),
        password: this.managerForm.password,
      })
      .subscribe({
        next: (response) => {
          this.submitting = false;

          this.toastService.success(response.message || 'Manager created successfully.');

          this.managerForm = {
            name: '',
            email: '',
            password: '',
          };

          this.showCreateForm = false;
          this.loadUsers();
        },
        error: (error) => {
          this.submitting = false;

          this.toastService.error(error.error?.message || 'Unable to create Manager account.');
        },
      });
  }

  // Change user role
  changeRole(user: UserManagement, role: string): void {
    if (user.role === role) {
      return;
    }

    this.userService.updateUserRole(user.id, { role }).subscribe({
      next: (response) => {
        this.toastService.success(response.message || 'User role updated successfully.');

        this.loadUsers();
      },
      error: (error) => {
        this.toastService.error(error.error?.message || 'Unable to update user role.');
      },
    });
  }

  // Activate / Deactivate account
  toggleStatus(user: UserManagement): void {
    const newStatus = !user.isActive;
    const action = newStatus ? 'activate' : 'deactivate';

    if (!confirm(`Are you sure you want to ${action} this account?`)) {
      return;
    }

    this.userService.updateUserStatus(user.id, { isActive: newStatus }).subscribe({
      next: (response) => {
        this.toastService.success(response.message || 'Account status updated successfully.');

        this.loadUsers();
      },
      error: (error) => {
        this.toastService.error(error.error?.message || 'Unable to update account status.');
      },
    });
  }

  // Count users by role
  get totalManagers(): number {
    return this.users.filter((user) => user.role === 'Manager').length;
  }

  get totalEmployees(): number {
    return this.users.filter((user) => user.role === 'Employee').length;
  }

  get activeUsers(): number {
    return this.users.filter((user) => user.isActive).length;
  }
}
