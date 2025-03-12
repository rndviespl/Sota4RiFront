import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IOffice } from '../interfaces/office';
import { IWorker } from '../interfaces/i-worker';
@Injectable({
  providedIn: 'root',
})
export class OfficeService {
  private baseUrl = `${window.location.origin}/api/Office`;

  constructor(private http: HttpClient) {}

  getAllOffices(): Observable<IOffice[]> {
    return this.http.get<IOffice[]>(this.baseUrl);
  }

  getOfficeById(id: number): Observable<IOffice> {
    return this.http.get<IOffice>(`${this.baseUrl}/${id}`);
  }

  getWorkersByOfficeId(id: number): Observable<IWorker[]> {
    return this.http.get<IWorker[]>(`${this.baseUrl}/${id}/Workers`);
  }

  createOffice(office: IOffice): Observable<IOffice> {
    return this.http.post<IOffice>(this.baseUrl, office);
  }

  updateOffice(id: number, office: IOffice): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, office);
  }

  deleteOffice(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
