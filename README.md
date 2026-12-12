# Employee Management System – Frontend

Angular frontend for the Secure Employee Management System. The application provides a role-aware interface for employees, managers, and administrators to access employee-management features.

## Project Overview

This repository contains the user interface. It communicates with the Employee Management Web API for authentication and data operations.

## Main Areas

- Login and user registration
- Role-based navigation and protected pages
- Employee directory and employee-management screens
- Employee self-profile
- Query/concern submission and tracking
- Form validation and user feedback through toast notifications

> The screens and available actions depend on the features enabled by the connected backend and the authenticated user's role.

## Technology Stack

- Angular 20
- TypeScript
- HTML and CSS
- Angular Router
- Angular HttpClient

## Prerequisites

- Node.js and npm
- Angular CLI compatible with the project
- Running instance of the Employee Management API

## Run Locally

```bash
git clone https://github.com/Bob299-bob/EmployeeManagerUI.git
cd EmployeeManagerUI
npm install
ng serve
```

Open `http://localhost:4200/`.

If Angular CLI is not installed globally, run the project with:

```bash
npx ng serve
```

## Backend Configuration

Configure the API base URL in the frontend environment or API service configuration used by the project. Replace the sample value with the URL of your running backend.

```text
http://localhost:<API_PORT>
```

Do not commit production secrets or private environment configuration.

## Related Project

- Backend/API: Secure Employee Management System API (configure the actual API repository URL here).

## Notes

This repository contains the frontend application. Authentication, authorization, validation, and data persistence must also be enforced by the backend; frontend route guards alone are not a security boundary.

## Author

Boby Gupta
