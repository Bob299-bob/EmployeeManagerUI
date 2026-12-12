import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { EmployeeService } from '../../../core/services/employee';
import { Employee } from '../../../models/employee.model';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class ManagerDashboardComponent implements OnInit {
  employees: Employee[] = [];
  isLoading = true;

  constructor(
    private employeeService: EmployeeService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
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
        console.error('Manager Dashboard Error:', error);

        this.toastService.error(error.error?.message || 'Unable to load employees.');

        this.isLoading = false;
      },
    });
  }
}
