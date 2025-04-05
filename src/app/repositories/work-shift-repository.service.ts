import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WorkShiftService } from '../services/work-shift.service';
import { IWorkShift } from '../interfaces/work-shift';

@Injectable({
  providedIn: 'root',
})
export class WorkShiftRepositoryService {
  constructor(private workShiftService: WorkShiftService) {}

  getAllWorkShifts(): Observable<IWorkShift[]> {
    return this.workShiftService.getAllWorkShifts();
  }

  getWorkShiftById(id: number): Observable<IWorkShift> {
    return this.workShiftService.getWorkShiftById(id);
  }

  getWorkShiftsByDate(date: string): Observable<IWorkShift[]> {
    return this.workShiftService.getWorkShiftsByDate(date);
  }

  getWorkShiftsByWorkerId(workerId: number, pageNumber: number, pageSize: number): Observable<any> {
    return this.workShiftService.getWorkShiftsByWorkerId(workerId, pageNumber, pageSize);
  }
  getWorkShiftsByWorkersAttendanceId(workerId: number, pageNumber: number, pageSize: number): Observable<any> {
    return this.workShiftService.getWorkShiftsByWorkerId(workerId, pageNumber, pageSize);
  }
  createWorkShift(workShift: IWorkShift): Observable<IWorkShift> {
    return this.workShiftService.createWorkShift(workShift);
  }

  updateWorkShift(id: number, workShift: IWorkShift): Observable<void> {
    return this.workShiftService.updateWorkShift(id, workShift);
  }

  startWorkShift(id: number): Observable<any> {
    return this.workShiftService.startWorkShift(id);
  }

  endWorkShift(id: number): Observable<any> {
    return this.workShiftService.endWorkShift(id);
  }

  markWorkShiftAsStarted(id: number): Observable<any> {
    return this.workShiftService.markWorkShiftAsStarted(id);
  }

  markWorkShiftAsNotStarted(id: number): Observable<any> {
    return this.workShiftService.markWorkShiftAsNotStarted(id);
  }

  deleteWorkShift(id: number): Observable<void> {
    return this.workShiftService.deleteWorkShift(id);
  }
}
