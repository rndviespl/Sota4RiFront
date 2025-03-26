import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IWorker } from '../interfaces/i-worker';
import { IWorkShift } from '../interfaces/work-shift';

@Injectable({
  providedIn: 'root',
})
export class WorkerService {
  private baseUrl = `${window.location.origin}/api/Worker`;

  constructor(private http: HttpClient) {}

  getAllWorkers(): Observable<IWorker[]> {
    return this.http.get<IWorker[]>(this.baseUrl);
  }

  getWorkerById(id: number): Observable<IWorker> {
    return this.http.get<IWorker>(`${this.baseUrl}/${id}`);
  }

  getWorkShiftsByWorkerId(id: number): Observable<IWorkShift[]> {
    return this.http.get<IWorkShift[]>(`${this.baseUrl}/${id}/workshifts`);
  }

  createWorker(worker: IWorker): Observable<IWorker> {
    return this.http.post<IWorker>(this.baseUrl, worker);
  }

  updateWorker(id: number, worker: IWorker): Observable<IWorker> {
    return this.http.put<IWorker>(`${this.baseUrl}/${id}`, worker);
  }

  deleteWorker(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
