import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { ToastService, ToastMessage } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class ToastComponent implements OnInit, OnDestroy {
  toasts: ToastMessage[] = [];

  private subscription?: Subscription;

  constructor(private toastService: ToastService) {}

  ngOnInit(): void {
    this.subscription = this.toastService.toasts$.subscribe((messages) => {
      this.toasts = messages;
    });
  }

  closeToast(id: number): void {
    this.toastService.remove(id);
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
