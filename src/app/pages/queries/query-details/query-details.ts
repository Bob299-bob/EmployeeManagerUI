import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { QueryService } from '../../../core/services/query.service';
import { AuthService } from '../../../core/services/auth';
import { ToastService } from '../../../core/services/toast.service';
import { Query } from '../../../models/query.model';

@Component({
  selector: 'app-query-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './query-details.html',
  styleUrl: './query-details.css',
})
export class QueryDetailsComponent implements OnInit {
  query: Query | null = null;

  message = '';
  selectedStatus = '';

  isLoading = false;
  isSending = false;
  isUpdatingStatus = false;

  userRole = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private queryService: QueryService,
    private authService: AuthService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.userRole = this.authService.getRole() || '';
    this.loadQuery();
  }

  get isManagerOrAdmin(): boolean {
    return this.userRole === 'Manager' || this.userRole === 'Admin';
  }

  get isClosed(): boolean {
    return this.query?.status?.toLowerCase() === 'closed';
  }

  // Back to role-specific queries page
  goBack(): void {
    if (this.userRole === 'Admin') {
      this.router.navigate(['/admin/queries']);
    } else if (this.userRole === 'Manager') {
      this.router.navigate(['/manager/queries']);
    } else {
      this.router.navigate(['/employee/queries']);
    }
  }

  loadQuery(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || isNaN(id)) {
      this.toastService.error('Invalid query ID.');
      return;
    }

    this.isLoading = true;

    this.queryService.getQueryById(id).subscribe({
      next: (response) => {
        this.query = response;
        this.selectedStatus = response.status;
        this.isLoading = false;
      },
      error: (error) => {
        this.toastService.error(error.error?.message || 'Unable to load query details.');
        this.isLoading = false;
      },
    });
  }

  sendMessage(): void {
    if (!this.query || !this.message.trim() || this.isClosed) {
      if (this.isClosed) {
        this.toastService.warning('This query is closed. You cannot send a message.');
      }
      return;
    }

    this.isSending = true;

    this.queryService
      .sendMessage(this.query.id, {
        message: this.message.trim(),
      })
      .subscribe({
        next: (response) => {
          this.query = response;
          this.message = '';
          this.isSending = false;

          this.toastService.success('Message sent successfully.');
        },
        error: (error) => {
          this.isSending = false;

          this.toastService.error(error.error?.message || 'Unable to send message.');
        },
      });
  }

  updateStatus(): void {
    if (!this.query || !this.isManagerOrAdmin) {
      return;
    }

    this.isUpdatingStatus = true;

    this.queryService
      .updateStatus(this.query.id, {
        status: this.selectedStatus as 'Open' | 'InProgress' | 'Resolved' | 'Closed',
      })
      .subscribe({
        next: (response) => {
          this.query = response;
          this.selectedStatus = response.status;
          this.isUpdatingStatus = false;

          this.toastService.success('Query status updated successfully.');
        },
        error: (error) => {
          this.isUpdatingStatus = false;

          this.toastService.error(error.error?.message || 'Unable to update query status.');
        },
      });
  }
}
