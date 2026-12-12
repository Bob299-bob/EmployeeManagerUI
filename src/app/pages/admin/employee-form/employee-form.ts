import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { EmployeeService } from '../../../core/services/employee';
import { AuthService } from '../../../core/services/auth';
import { ToastService } from '../../../core/services/toast.service';
import { CreateEmployeeRequest, Employee } from '../../../models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeFormComponent implements OnInit {
  employeeForm: FormGroup;
  employeeId: number | null = null;

  isEditMode = false;
  isLoading = false;

  userRole = '';

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private authService: AuthService,
    private toastService: ToastService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.employeeForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.maxLength(50)]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      emergencyContact: ['', Validators.required],
      designation: ['', Validators.required],
      salary: [null],
      departmentId: [null, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit(): void {
    this.userRole = this.authService.getRole() || '';

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.employeeId = Number(id);
      this.isEditMode = true;
      this.loadEmployee(this.employeeId);
    }
  }

  get employeeListRoute(): string {
    return this.userRole === 'Manager' ? '/manager/employees' : '/admin/employees';
  }

  loadEmployee(id: number): void {
    this.isLoading = true;

    this.employeeService.getById(id).subscribe({
      next: (employee: Employee) => {
        this.employeeForm.patchValue({
          firstName: employee.firstName,
          lastName: employee.lastName,
          dateOfBirth: employee.dateOfBirth ? employee.dateOfBirth.substring(0, 10) : '',
          gender: employee.gender,
          phoneNumber: employee.phoneNumber,
          email: employee.email,
          address: employee.address,
          emergencyContact: employee.emergencyContact,
          designation: employee.designation,
          salary: employee.salary,
          departmentId: employee.departmentId,
        });

        this.isLoading = false;
      },
      error: (error) => {
        this.toastService.error(error.error?.message || 'Unable to load employee details.');
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      this.toastService.warning('Please complete all required fields correctly.');
      return;
    }

    const request: CreateEmployeeRequest = {
      ...this.employeeForm.value,
      salary: this.employeeForm.value.salary === '' ? null : this.employeeForm.value.salary,
      departmentId: Number(this.employeeForm.value.departmentId),
    };

    this.isLoading = true;

    if (this.isEditMode && this.employeeId !== null) {
      this.employeeService.update(this.employeeId, request).subscribe({
        next: () => {
          this.isLoading = false;
          this.toastService.success('Employee updated successfully.');
          this.router.navigate([this.employeeListRoute]);
        },
        error: (error) => {
          this.toastService.error(error.error?.message || 'Unable to update employee.');
          this.isLoading = false;
        },
      });
    } else {
      this.employeeService.create(request).subscribe({
        next: () => {
          this.isLoading = false;
          this.toastService.success('Employee created successfully.');
          this.router.navigate([this.employeeListRoute]);
        },
        error: (error) => {
          this.toastService.error(error.error?.message || 'Unable to create employee.');
          this.isLoading = false;
        },
      });
    }
  }
}
