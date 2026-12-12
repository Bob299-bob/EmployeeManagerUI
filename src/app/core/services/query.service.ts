import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Query,
  CreateQueryRequest,
  SendQueryMessageRequest,
  UpdateQueryStatusRequest,
  QueryApiResponse,
} from '../../models/query.model';

@Injectable({
  providedIn: 'root',
})
export class QueryService {
  private apiUrl = `${environment.apiUrl}/Queries`;

  constructor(private http: HttpClient) {}

  // Employee: Create a new query
  createQuery(request: CreateQueryRequest): Observable<QueryApiResponse> {
    return this.http.post<QueryApiResponse>(this.apiUrl, request);
  }

  // Employee: Get logged-in employee's queries
  getMyQueries(): Observable<Query[]> {
    return this.http.get<Query[]>(`${this.apiUrl}/my`);
  }

  // Manager/Admin: Get all employee queries
  getAllQueries(): Observable<Query[]> {
    return this.http.get<Query[]>(this.apiUrl);
  }

  // Get query details and conversation
  getQueryById(id: number): Observable<Query> {
    return this.http.get<Query>(`${this.apiUrl}/${id}`);
  }

  // Send a message in a query
  sendMessage(id: number, request: SendQueryMessageRequest): Observable<Query> {
    return this.http.post<Query>(`${this.apiUrl}/${id}/messages`, request);
  }

  // Manager/Admin: Update query status
  updateStatus(id: number, request: UpdateQueryStatusRequest): Observable<Query> {
    return this.http.patch<Query>(`${this.apiUrl}/${id}/status`, request);
  }
}
