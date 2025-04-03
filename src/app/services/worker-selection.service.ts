import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { IWorker } from '../interfaces/i-worker';

@Injectable({
  providedIn: 'root',
})
export class WorkerSelectionService {

  constructor() {}

  findWorkerById(workers: IWorker[], workerName: string): number | null {
    const selectedWorker = workers.find(worker =>
      `${worker.surname} ${worker.name} ${worker.patronymic}` === workerName
    );
    return selectedWorker ? selectedWorker.workerId : null;
  }
}
//   private workers: IWorker[] = [];

//   setWorkers(workers: IWorker[]): void {
//     this.workers = workers;
//   }

//   selectWorker(workerName: string, form: FormGroup): void {
//     const selectedWorker = this.workers.find(worker =>
//       `${worker.surname} ${worker.name} ${worker.patronymic}` === workerName
//     );

//     if (selectedWorker) {
//       form.get('workerId')?.setValue(selectedWorker.workerId);
//       console.log('Selected Worker ID:', selectedWorker.workerId);
//     } else {
//       console.error('Worker not found:', workerName);
//     }
//   }
// }
