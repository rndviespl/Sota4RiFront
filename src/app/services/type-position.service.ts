import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITypePosition } from '../interfaces/itype-position';

@Injectable({
  providedIn: 'root',
})
export class TypePositionService {
  private baseUrl = `${window.location.origin}/api/TypePosition`;

  constructor(private http: HttpClient) {}

  getAllTypePositions(): Observable<ITypePosition[]> {
    return this.http.get<ITypePosition[]>(this.baseUrl);
  }

  getTypePositionById(id: number): Observable<ITypePosition> {
    return this.http.get<ITypePosition>(`${this.baseUrl}/${id}`);
  }

  createTypePosition(typePosition: ITypePosition): Observable<ITypePosition> {
    return this.http.post<ITypePosition>(this.baseUrl, typePosition);
  }

  updateTypePosition(id: number, typePosition: ITypePosition): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, typePosition);
  }

  deleteTypePosition(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
