import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IPositionAtWork } from '../interfaces/iposition-at-work';

@Injectable({
  providedIn: 'root',
})
export class PositionAtWorkService {
  private baseUrl = `${window.location.origin}/api/PositionAtWork`;

  constructor(private http: HttpClient) {}

  getAllPositions(): Observable<IPositionAtWork[]> {
    return this.http.get<IPositionAtWork[]>(this.baseUrl);
  }

  getPositionById(id: number): Observable<IPositionAtWork> {
    return this.http.get<IPositionAtWork>(`${this.baseUrl}/${id}`);
  }

  createPosition(position: IPositionAtWork): Observable<IPositionAtWork> {
    return this.http.post<IPositionAtWork>(this.baseUrl, position);
  }

  updatePosition(id: number, position: IPositionAtWork): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, position);
  }

  deletePosition(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
