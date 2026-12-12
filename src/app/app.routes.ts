import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';

// Authentication
import { LoginComponent } from './pages/auth/login/login';
import { RegisterComponent } from './pages/auth/register/register';

// Layout
import { MainLayoutComponent } from './shared/layouts/main-layout/main-layout';

// Admin
import { AdminDashboardComponent } from './pages/admin/dashboard/dashboard';
import { EmployeesComponent } from './pages/admin/employees/employees';
import { EmployeeFormComponent } from './pages/admin/employee-form/employee-form';
import { UserManagementComponent } from './pages/admin/user-management/user-management';

// Manager
import { ManagerDashboardComponent } from './pages/manager/dashboard/dashboard';

// Employee
import { EmployeeDashboardComponent } from './pages/employee/dashboard/dashboard';

// Queries
import { EmployeeQueriesComponent } from './pages/queries/employee-queries/employee-queries';
import { QueryCreateComponent } from './pages/queries/query-create/query-create';
import { QueryDetailsComponent } from './pages/queries/query-details/query-details';
import { ManagementQueriesComponent } from './pages/queries/management-queries/management-queries';

export const routes: Routes = [
  // Authentication
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },

  // Protected Application Layout
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      // Admin Routes
      {
        path: 'admin/dashboard',
        component: AdminDashboardComponent,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
      },
      {
        path: 'admin/employees',
        component: EmployeesComponent,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
      },
      {
        path: 'admin/employees/create',
        component: EmployeeFormComponent,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
      },
      {
        path: 'admin/employees/edit/:id',
        component: EmployeeFormComponent,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
      },
      {
        path: 'admin/user-management',
        component: UserManagementComponent,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
      },

      // Admin Query Routes
      {
        path: 'admin/queries',
        component: ManagementQueriesComponent,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
      },
      {
        path: 'admin/queries/:id',
        component: QueryDetailsComponent,
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
      },

      // Manager Routes
      {
        path: 'manager/dashboard',
        component: ManagerDashboardComponent,
        canActivate: [roleGuard],
        data: { roles: ['Manager'] },
      },
      {
        path: 'manager/employees',
        component: EmployeesComponent,
        canActivate: [roleGuard],
        data: { roles: ['Manager'] },
      },
      {
        path: 'manager/employees/create',
        component: EmployeeFormComponent,
        canActivate: [roleGuard],
        data: { roles: ['Manager'] },
      },
      {
        path: 'manager/employees/edit/:id',
        component: EmployeeFormComponent,
        canActivate: [roleGuard],
        data: { roles: ['Manager'] },
      },

      // Manager Query Routes
      {
        path: 'manager/queries',
        component: ManagementQueriesComponent,
        canActivate: [roleGuard],
        data: { roles: ['Manager'] },
      },
      {
        path: 'manager/queries/:id',
        component: QueryDetailsComponent,
        canActivate: [roleGuard],
        data: { roles: ['Manager'] },
      },

      // Employee Routes
      {
        path: 'employee/dashboard',
        component: EmployeeDashboardComponent,
        canActivate: [roleGuard],
        data: { roles: ['Employee'] },
      },

      // Employee Query Routes
      {
        path: 'employee/queries',
        component: EmployeeQueriesComponent,
        canActivate: [roleGuard],
        data: { roles: ['Employee'] },
      },
      {
        path: 'employee/queries/create',
        component: QueryCreateComponent,
        canActivate: [roleGuard],
        data: { roles: ['Employee'] },
      },
      {
        path: 'employee/queries/:id',
        component: QueryDetailsComponent,
        canActivate: [roleGuard],
        data: { roles: ['Employee'] },
      },
    ],
  },

  // Default Route
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  // Unknown Route
  {
    path: '**',
    redirectTo: 'login',
  },
];
