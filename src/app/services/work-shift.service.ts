import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IWorkShift } from '../interfaces/work-shift';

@Injectable({
  providedIn: 'root',
})
export class WorkShiftService {
  private baseUrl = `${window.location.origin}/api/WorkShift`;
  private baseUrl2 = `${window.location.origin}/api/WorkerAttendance`;
  constructor(private http: HttpClient) {}

  getAllWorkShifts(): Observable<IWorkShift[]> {
    return this.http.get<IWorkShift[]>(this.baseUrl);
  }

  getWorkShiftById(id: number): Observable<IWorkShift> {
    return this.http.get<IWorkShift>(`${this.baseUrl}/${id}`);
  }

  getWorkShiftsByDate(date: string): Observable<IWorkShift[]> {
    return this.http.get<IWorkShift[]>(`${this.baseUrl}/date?date=${date}`);
  }

  getWorkShiftsByWorkerId(workerId: number, pageNumber: number, pageSize: number): Observable<any> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<any>(`${this.baseUrl}/worker/${workerId}`, { params });
  }

  getWorkShiftsByWorkersAttendanceId(workerId: number, pageNumber: number, pageSize: number): Observable<any> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<any>(`${this.baseUrl2}/worker/${workerId}`, { params });
  }
  
  createWorkShift(workShift: IWorkShift): Observable<IWorkShift> {
    return this.http.post<IWorkShift>(this.baseUrl, workShift);
  }

  updateWorkShift(id: number, workShift: IWorkShift): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, workShift);
  }

  startWorkShift(id: number): Observable<IWorkShift> {
    return this.http.put<IWorkShift>(`${this.baseUrl}/${id}/start`, null);
  }

  endWorkShift(id: number): Observable<IWorkShift> {
    return this.http.put<IWorkShift>(`${this.baseUrl}/${id}/end`, null);
  }

  markWorkShiftAsStarted(id: number): Observable<IWorkShift> {
    return this.http.put<IWorkShift>(`${this.baseUrl}/${id}/mark-started`, null);
  }

  markWorkShiftAsNotStarted(id: number): Observable<IWorkShift> {
    return this.http.put<IWorkShift>(`${this.baseUrl}/${id}/mark-not-started`, null);
  }

  deleteWorkShift(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
