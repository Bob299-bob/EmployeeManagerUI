import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { QueryService } from '../../../core/services/query.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-query-create',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './query-create.html',
  styleUrl: './query-create.css',
})
export class QueryCreateComponent {
  subject = '';
  description = '';

  isSubmitting = false;

  constructor(
    private queryService: QueryService,
    private toastService: ToastService,
    private router: Router,
  ) {}

  submitQuery(): void {
    if (!this.subject.trim() || !this.description.trim()) {
      this.toastService.warning('Please enter both subject and description.');
      return;
    }

    this.isSubmitting = true;

    this.queryService
      .createQuery({
        subject: this.subject.trim(),
        description: this.description.trim(),
      })
      .subscribe({
        next: (response) => {
          this.isSubmitting = false;

          this.toastService.success('Query submitted successfully.');

          // Open the newly created query
          this.router.navigate(['/employee/queries', response.data.id]);
        },
        error: (error) => {
          this.isSubmitting = false;

          this.toastService.error(
            error.error?.message || 'Unable to submit query. Please try again.',
          );
        },
      });
  }
}
