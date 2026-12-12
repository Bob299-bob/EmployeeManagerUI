import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { EmployeeService } from '../../../core/services/employee';
import { AuthService } from '../../../core/services/auth';
import { ToastService } from '../../../core/services/toast.service';
import { Employee } from '../../../models/employee.model';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  isLoading = true;

  userRole = '';

  constructor(
    private employeeService: EmployeeService,
    private authService: AuthService,
    private toastService: ToastService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.userRole = this.authService.getRole() || '';
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.isLoading = true;

    this.employeeService.getAll().subscribe({
      next: (data) => {
        this.employees = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.toastService.error(error.error?.message || 'Unable to load employees.');
      },
    });
  }

  get employeeListRoute(): string {
    return this.userRole === 'Manager' ? '/manager/employees' : '/admin/employees';
  }

  get employeeCreateRoute(): string {
    return this.userRole === 'Manager' ? '/manager/employees/create' : '/admin/employees/create';
  }

  editEmployee(id: number): void {
    const route =
      this.userRole === 'Manager' ? ['/manager/employees/edit', id] : ['/admin/employees/edit', id];

    this.router.navigate(route);
  }

  deleteEmployee(id: number): void {
    // Only Admin can delete employees
    if (this.userRole !== 'Admin') {
      this.toastService.error('You are not authorized to delete employees.');
      return;
    }

    const confirmed = confirm('Are you sure you want to delete this employee?');

    if (!confirmed) {
      return;
    }

    this.employeeService.delete(id).subscribe({
      next: (response) => {
        this.toastService.success(response.message || 'Employee deleted successfully.');

        this.loadEmployees();
      },
      error: (error) => {
        this.toastService.error(error.error?.message || 'Unable to delete employee.');
      },
    });
  }
}
