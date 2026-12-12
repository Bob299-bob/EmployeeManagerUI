import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { QueryService } from '../../../core/services/query.service';
import { Query } from '../../../models/query.model';
import { AuthService } from '../../../core/services/auth';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-management-queries',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './management-queries.html',
  styleUrl: './management-queries.css',
})
export class ManagementQueriesComponent implements OnInit {
  queries: Query[] = [];
  filteredQueries: Query[] = [];

  selectedStatus = 'All';
  isAdmin = false;
  isLoading = false;

  constructor(
    private queryService: QueryService,
    private authService: AuthService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.getRole() === 'Admin';
    this.loadQueries();
  }

  loadQueries(): void {
    this.isLoading = true;

    this.queryService.getAllQueries().subscribe({
      next: (response) => {
        this.queries = response;
        this.applyFilter();
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.toastService.error(error.error?.message || 'Unable to load queries.');
      },
    });
  }

  applyFilter(): void {
    if (this.selectedStatus === 'All') {
      this.filteredQueries = this.queries;
      return;
    }

    this.filteredQueries = this.queries.filter(
      (query) => query.status.toLowerCase() === this.selectedStatus.toLowerCase(),
    );
  }

  onStatusChange(status: string): void {
    this.selectedStatus = status;
    this.applyFilter();
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'open':
        return 'status-open';

      case 'inprogress':
      case 'in progress':
        return 'status-progress';

      case 'resolved':
        return 'status-resolved';

      case 'closed':
        return 'status-closed';

      default:
        return '';
    }
  }
}
