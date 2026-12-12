export interface CreateQueryRequest {
  subject: string;
  description: string;
}

export interface SendQueryMessageRequest {
  message: string;
}

export interface UpdateQueryStatusRequest {
  status: 'Open' | 'InProgress' | 'Resolved' | 'Closed';
}

export interface QueryMessage {
  id: number;
  senderUserId: number;
  senderName: string;
  senderRole: string;
  message: string;
  sentAt: string;
}

export interface Query {
  id: number;
  employeeId: number;
  employeeName: string;
  subject: string;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string | null;
  closedAt: string | null;
  messages: QueryMessage[];
}

export interface QueryApiResponse {
  message: string;
  data: Query;
}
