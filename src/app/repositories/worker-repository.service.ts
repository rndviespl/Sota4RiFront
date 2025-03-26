import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WorkerService } from '../services/worker.service';
import { IWorkShift } from '../interfaces/work-shift';
import { IWorker } from '../interfaces/i-worker';

@Injectable({
  providedIn: 'root',
})
export class WorkerRepositoryService {
  constructor(private workerService: WorkerService) {}

  getAllWorkers(): Observable<IWorker[]> {
    return this.workerService.getAllWorkers();
  }

  getWorkerById(id: number): Observable<IWorker> {
    return this.workerService.getWorkerById(id);
  }

  getWorkShiftsByWorkerId(id: number): Observable<IWorkShift[]> {
    return this.workerService.getWorkShiftsByWorkerId(id);
  }

  createWorker(worker: IWorker): Observable<IWorker> {
    return this.workerService.createWorker(worker);
  }

  updateWorker(id: number, worker: IWorker): Observable<IWorker> {
    return this.workerService.updateWorker(id, worker);
  }

  deleteWorker(id: number): Observable<void> {
    return this.workerService.deleteWorker(id);
  }
}
