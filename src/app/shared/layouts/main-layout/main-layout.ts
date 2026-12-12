import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayoutComponent {
  userName = localStorage.getItem('name') || 'User';
  userRole = localStorage.getItem('role') || '';

  isSidebarOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  // Open or close sidebar
  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  // Close sidebar
  closeSidebar(): void {
    this.isSidebarOpen = false;
  }

  // Close sidebar on Escape key
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeSidebar();
  }

  // Logout
  logout(): void {
    this.authService.logout().subscribe({
      next: () => this.finishLogout(),
      error: () => this.finishLogout(),
    });
  }

  private finishLogout(): void {
    this.authService.clearSession();

    this.router.navigate(['/login']);
  }
}
