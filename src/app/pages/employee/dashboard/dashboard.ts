import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeService } from '../../../core/services/employee';
import { Employee } from '../../../models/employee.model';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class EmployeeDashboardComponent implements OnInit {
  employee: Employee | null = null;
  isLoading = true;

  constructor(
    private employeeService: EmployeeService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading = true;

    this.employeeService.getMyProfile().subscribe({
      next: (data) => {
        this.employee = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.toastService.error(error.error?.message || 'Unable to load your profile.');

        this.isLoading = false;
      },
    });
  }
}
