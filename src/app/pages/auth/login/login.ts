import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private toastService: ToastService,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.toastService.warning('Please enter valid email and password.');
      return;
    }

    this.isLoading = true;

    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        const role = response.data.role;

        if (role === 'Admin') {
          this.toastService.success('Admin login successful.');
          this.router.navigate(['/admin/dashboard']);
        } else if (role === 'Manager') {
          this.toastService.success('Manager login successful.');
          this.router.navigate(['/manager/dashboard']);
        } else if (role === 'Employee') {
          this.toastService.success('Employee login successful.');
          this.router.navigate(['/employee/dashboard']);
        } else {
          this.authService.clearSession();
          this.toastService.error('Your account has an unrecognized role.');
        }

        this.isLoading = false;
      },
      error: (error) => {
        this.toastService.error(
          error.error?.message || 'Login failed. Please check your credentials.',
        );

        this.isLoading = false;
      },
    });
  }
}
