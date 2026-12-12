import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { QueryService } from '../../../core/services/query.service';
import { ToastService } from '../../../core/services/toast.service';
import { Query } from '../../../models/query.model';

@Component({
  selector: 'app-employee-queries',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-queries.html',
  styleUrl: './employee-queries.css',
})
export class EmployeeQueriesComponent implements OnInit {
  queries: Query[] = [];
  isLoading = false;

  constructor(
    private queryService: QueryService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.loadQueries();
  }

  loadQueries(): void {
    this.isLoading = true;

    this.queryService.getMyQueries().subscribe({
      next: (response) => {
        this.queries = response;
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.toastService.error(error.error?.message || 'Unable to load your queries.');
      },
    });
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
