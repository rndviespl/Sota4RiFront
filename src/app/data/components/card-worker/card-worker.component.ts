import { Component, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { IWorker } from '../../../interfaces/i-worker';
import { CommonModule, DatePipe } from '@angular/common';
import { TuiDocCode } from '@taiga-ui/addon-doc';
import { Router, RouterModule } from '@angular/router';
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { TuiDialogService, TuiAlertService, tuiDialog, TuiIcon } from '@taiga-ui/core';
import { WorkerDialogComponent } from '../worker-dialog/worker-dialog.component';
import { IconTrashComponent } from '../icon-trash/icon-trash.component';
import { IOffice } from '../../../interfaces/office';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { WorkShiftRepositoryService } from '../../../repositories/work-shift-repository.service';
import { Subscription } from 'rxjs';
import { IWorkShift } from '../../../interfaces/work-shift';

@Component({
  selector: 'app-card-worker',
  imports: [
    CommonModule,
    RouterModule,
    WorkerDialogComponent,
    IconTrashComponent,
    TuiIcon,
    TuiDocCode
  ],
  templateUrl: './card-worker.component.html',
  styleUrls: ['./card-worker.component.css',
    //  '../../styles/card.css'
  ],
})
export class CardWorkerComponent {
  @Input() workerInfo!: IWorker;
  @Input() officeInfo!: IOffice;
  @Input() positionInfo!: IPositionAtWork;
  @Output() workerSelected = new EventEmitter<IWorker>();
  @Output() editWorker = new EventEmitter<IWorker>();
  private oldName: string | null = null;
   workShifts: IWorkShift[] = [];
    private sub: Subscription | null = null;

  constructor(
    private workerRepository: WorkerRepositoryService,
    private workShiftRepository: WorkShiftRepositoryService,
    private dialogs: TuiDialogService,
    private alerts: TuiAlertService,
    private cd: ChangeDetectorRef,
    private router: Router // добавляем Router
  ) { }

  // Use dates directly if they are already Date objects
  get startDate(): Date | null {
    return this.workerInfo.startDate instanceof Date ? this.workerInfo.startDate : null;
  }

  get endDate(): Date | null {
    return this.workerInfo.endDate instanceof Date ? this.workerInfo.endDate : null;
  }

  onSelectWorker() {
    this.router.navigate(['/WorkShift', this.workerInfo.workerId]);
  }

 protected showWorkersAttendance(): void {
  this.router.navigate(['/WorkerAttendance', this.workerInfo.workerId]);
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
    // Open the dialog with the current worker info
    this.dialog({ ...this.workerInfo }).subscribe({
      next: (data) => {
        // Handle the data returned from the dialog
        this.workerRepository.updateWorker(data.workerId, data).subscribe({
          next: (response) => {
            // Handle successful worker update
            console.log('Работник обновлен:', response);
            this.workerInfo = data;
            this.cd.markForCheck();
            // this.alerts
            //   .open('Работник успешно обновлен', { appearance: 'success' })
            //   .subscribe();
          },
          error: (error) => {
            // Handle errors during worker update
            this.handleError('Ошибка при обновлении работника', error);
          },
        });
      },
      complete: () => console.info('Dialog closed'),
    });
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

  onDeleteConfirmed(): void {
    this.workerRepository.deleteWorker(this.workerInfo.workerId).subscribe({
      next: () => this.handleWorkerDeletion(),
      error: (error) => this.handleError('Ошибка при удалении работника', error),
    });
  }
  private handleWorkerDeletion(): void {
    console.log(`Работник "${this.workerInfo.name}" удален.`);
    this.workerSelected.emit(this.workerInfo);
  }
}
