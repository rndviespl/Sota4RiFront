import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OfficeService } from '../services/office.service';
import { IOffice } from '../interfaces/office';
import { IWorker } from '../interfaces/i-worker';


@Injectable({
  providedIn: 'root',
})
export class OfficeRepositoryService {
  constructor(private officeService: OfficeService) {}

  getAllOffices(): Observable<IOffice[]> {
    return this.officeService.getAllOffices();
  }

  getOfficeById(id: number): Observable<IOffice> {
    return this.officeService.getOfficeById(id);
  }

  getWorkersByOfficeId(id: number): Observable<IWorker[]> {
    return this.officeService.getWorkersByOfficeId(id);
  }

  createOffice(office: IOffice): Observable<IOffice> {
    return this.officeService.createOffice(office);
  }

  updateOffice(id: number, office: IOffice): Observable<void> {
    return this.officeService.updateOffice(id, office);
  }

  deleteOffice(id: number): Observable<void> {
    return this.officeService.deleteOffice(id);
  }
}
