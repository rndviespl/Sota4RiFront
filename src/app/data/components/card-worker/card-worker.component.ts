import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IWorker } from '../../../interfaces/i-worker';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-card-worker',
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './card-worker.component.html',
  styleUrls: ['./card-worker.component.css'],
})
export class CardWorkerComponent {
  @Input() workerInfo!: IWorker;
  @Output() workerSelected = new EventEmitter<IWorker>();
  @Output() editWorker = new EventEmitter<IWorker>();

  // Используем даты напрямую, если они уже являются объектами Date
  get startDate(): Date | null {
    return this.workerInfo.startDate instanceof Date ? this.workerInfo.startDate : null;
  }

  get endDate(): Date | null {
    return this.workerInfo.endDate instanceof Date ? this.workerInfo.endDate : null;
  }

  onSelectWorker() {
    this.workerSelected.emit(this.workerInfo);
  }

  onEditWorker() {
    this.editWorker.emit(this.workerInfo);
  }
}
