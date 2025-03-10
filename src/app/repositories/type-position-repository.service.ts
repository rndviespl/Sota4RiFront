import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TypePositionService } from '../services/type-position.service';
import { ITypePosition } from '../interfaces/itype-position';

@Injectable({
  providedIn: 'root',
})
export class TypePositionRepositoryService {
  constructor(private typePositionService: TypePositionService) {}

  getAllTypePositions(): Observable<ITypePosition[]> {
    return this.typePositionService.getAllTypePositions();
  }

  getTypePositionById(id: number): Observable<ITypePosition> {
    return this.typePositionService.getTypePositionById(id);
  }

  createTypePosition(typePosition: ITypePosition): Observable<ITypePosition> {
    return this.typePositionService.createTypePosition(typePosition);
  }

  updateTypePosition(id: number, typePosition: ITypePosition): Observable<void> {
    return this.typePositionService.updateTypePosition(id, typePosition);
  }

  deleteTypePosition(id: number): Observable<void> {
    return this.typePositionService.deleteTypePosition(id);
  }
}
