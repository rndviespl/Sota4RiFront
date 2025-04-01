import { Component, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { IWorkShift } from "../../../interfaces/work-shift";
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TuiDialogService, TuiAlertService, tuiDialog, TuiIcon } from '@taiga-ui/core';
import { WorkShiftDialogComponent } from '../work-shift-dialog/work-shift-dialog.component';
import { IconTrashComponent } from '../icon-trash/icon-trash.component';
import { WorkShiftRepositoryService } from '../../../repositories/work-shift-repository.service';

@Component({
  selector: 'app-card-work-shift',
  imports: [
    CommonModule,
    RouterModule,
    WorkShiftDialogComponent,
    IconTrashComponent,
    TuiIcon
  ],
  templateUrl: './card-work-shift.component.html',
  styleUrls: ['./card-work-shift.component.css'],
})
export class CardWorkShiftComponent {
  @Input() workShiftInfo!: IWorkShift;
  @Output() workShiftSelected = new EventEmitter<IWorkShift>();

  constructor(
    private workShiftRepository: WorkShiftRepositoryService,
    private dialogs: TuiDialogService,
    private alerts: TuiAlertService,
    private cd: ChangeDetectorRef
  ) {}

  onSelectWorkShift(): void {
    this.workShiftSelected.emit(this.workShiftInfo);
  }

  private readonly dialog = tuiDialog(WorkShiftDialogComponent, {
    dismissible: true,
    label: 'Редактировать смену',
  });

  openEditDialog(event: Event): void {
    event.stopPropagation();
    this.dialog(this.workShiftInfo).subscribe({
      next: (data) => {
        this.workShiftRepository.updateWorkShift(data.workShiftId, data).subscribe({
          next: (response) => {
            console.log('Смена обновлена:', response);
            this.workShiftInfo = data;
            this.cd.markForCheck();
          },
          error: (error) => {
            this.handleError('Ошибка при обновлении смены', error);
          },
        });
      },
      complete: () => console.info('Dialog closed'),
    });
  }

  private handleError(message: string, error: any): void {
    console.error(message, error);
    this.alerts.open(message, { appearance: 'negative' }).subscribe();
  }

  onDeleteConfirmed(): void {
    this.workShiftRepository.deleteWorkShift(this.workShiftInfo.workShiftId).subscribe({
      next: () => this.handleWorkShiftDeletion(),
      error: (error) => this.handleError('Ошибка при удалении смены', error),
    });
  }

  private handleWorkShiftDeletion(): void {
    console.log(`Смена "${this.workShiftInfo.workShiftId}" удалена.`);
    this.workShiftSelected.emit(this.workShiftInfo);
  }
}
