import { Component, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { IWorker } from '../../../interfaces/i-worker';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { TuiDialogService, TuiAlertService, tuiDialog } from '@taiga-ui/core';
import { WorkerDialogComponent } from '../worker-dialog/worker-dialog.component';

@Component({
  selector: 'app-card-worker',
  imports: [
    CommonModule,
    RouterModule,
    WorkerDialogComponent
  ],
  templateUrl: './card-worker.component.html',
  styleUrls: ['./card-worker.component.css'],
})
export class CardWorkerComponent {
  @Input() workerInfo!: IWorker;
  @Output() workerSelected = new EventEmitter<IWorker>();
  @Output() editWorker = new EventEmitter<IWorker>();
  private oldName: string | null = null;

  constructor(
    private workerRepository: WorkerRepositoryService,
    private dialogs: TuiDialogService,
    private alerts: TuiAlertService,
    private cd: ChangeDetectorRef
  ) {}

  // Use dates directly if they are already Date objects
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
  private readonly dialog = tuiDialog(WorkerDialogComponent, {
    dismissible: true,
    label: 'Редактировать',
  });
  
  openEditDialog(): void {
    this.oldName = this.workerInfo.name;
    this.dialog({ ...this.workerInfo }).subscribe({
      next: (data) => this.handleEditDialogData(data),
      complete: () => console.info('Dialog closed'),
    });
  }

  onDeleteConfirmed(): void {
    this.workerRepository.deleteWorker(this.workerInfo.workerId).subscribe({
      next: () => this.handleWorkerDeletion(),
      error: (error) => this.handleError('Ошибка при удалении работника', error),
    });
  }

  private handleEditDialogData(data: IWorker): void {
    this.workerRepository.updateWorker(data.workerId, data).subscribe({
      next: (response) => this.handleWorkerUpdate(response, data),
      error: (error) => this.handleWorkerUpdateError(error),
    });
  }

  private handleWorkerUpdate(response: IWorker, data: IWorker): void {
    console.log('Работник обновлен:', response);
    this.workerInfo = data;
    this.cd.markForCheck();
    this.alerts
      .open('Работник успешно обновлен', { appearance: 'success' })
      .subscribe();
  }

  private handleWorkerUpdateError(error: any): void {
    this.handleError('Ошибка при обновлении работника', error);
  }

  private handleWorkerDeletion(): void {
    console.log(`Работник "${this.workerInfo.name}" удален.`);
    this.workerSelected.emit(this.workerInfo);
  }

  private handleError(message: string, error: any): void {
    console.error(message, error);
    if (error.status === 409) {
      this.alerts
        .open(`${message}: Работник с таким именем уже существует`, {
          appearance: 'negative',
        })
        .subscribe();
    } else {
      this.alerts.open(message, { appearance: 'negative' }).subscribe();
    }
  }
}
