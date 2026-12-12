export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  email: string;
  address: string;
  emergencyContact: string;
  designation: string;
  salary: number | null;
  isActive: boolean;
  departmentId: number;
  departmentName: string;
  userId: number;
  createdAt: string;
}

export interface CreateEmployeeRequest {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  email: string;
  address: string;
  emergencyContact: string;
  designation: string;
  salary: number | null;
  departmentId: number;
}

export interface UpdateEmployeeRequest extends CreateEmployeeRequest {}
