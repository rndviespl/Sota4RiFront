import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PositionAtWorkService } from '../services/position-at-work.service';
import { IPositionAtWork } from '../interfaces/iposition-at-work';

@Injectable({
  providedIn: 'root',
})
export class PositionAtWorkRepositoryService {
  constructor(private positionAtWorkService: PositionAtWorkService) {}

  getAllPositions(): Observable<IPositionAtWork[]> {
    return this.positionAtWorkService.getAllPositions();
  }

  getPositionById(id: number): Observable<IPositionAtWork> {
    return this.positionAtWorkService.getPositionById(id);
  }

  createPosition(position: IPositionAtWork): Observable<IPositionAtWork> {
    return this.positionAtWorkService.createPosition(position);
  }

  updatePosition(id: number, position: IPositionAtWork): Observable<void> {
    return this.positionAtWorkService.updatePosition(id, position);
  }

  deletePosition(id: number): Observable<void> {
    return this.positionAtWorkService.deletePosition(id);
  }
}
