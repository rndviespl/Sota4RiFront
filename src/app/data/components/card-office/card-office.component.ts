import { Component, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { IOffice } from '../../../interfaces/office';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TuiDialogService, TuiAlertService, tuiDialog, TuiIcon } from '@taiga-ui/core';
import { OfficeDialogComponent } from '../office-dialog/office-dialog.component';
import { OfficeRepositoryService } from '../../../repositories/office-repository.service';

@Component({
  selector: 'app-card-office',
  imports: [
    CommonModule,
    RouterModule,
    OfficeDialogComponent,
    TuiIcon
  ],
  templateUrl: './card-office.component.html',
  styleUrls: ['./card-office.component.css'],
})
export class CardOfficeComponent {
  @Input() officeInfo!: IOffice;
  @Output() officeSelected = new EventEmitter<IOffice>();

  constructor(
    private officeRepository: OfficeRepositoryService,
    private dialogs: TuiDialogService,
    private alerts: TuiAlertService,
    private cd: ChangeDetectorRef
  ) {}

  onSelectOffice(): void {
    this.officeSelected.emit(this.officeInfo);
  }

  private readonly dialog = tuiDialog(OfficeDialogComponent, {
    dismissible: true,
    label: 'Редактировать офис',
  });

  openEditOfficeDialog(event: Event): void {
    event.stopPropagation();
    this.dialog(this.officeInfo).subscribe({
      next: (data) => {
        this.officeRepository.updateOffice(data.officeId, data).subscribe({
          next: (response) => {
            console.log('Офис обновлен:', response);
            this.officeInfo = data;
            this.cd.markForCheck();
          },
          error: (error) => {
            this.handleError('Ошибка при обновлении офиса', error);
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

  onDeleteOffice(event: Event): void {
    event.stopPropagation();
    this.officeRepository.deleteOffice(this.officeInfo.officeId).subscribe({
      next: () => this.handleOfficeDeletion(),
      error: (error) => this.handleError('Ошибка при удалении офиса', error),
    });
  }

  private handleOfficeDeletion(): void {
    console.log(`Офис "${this.officeInfo.officeId}" удален.`);
    this.officeSelected.emit(this.officeInfo);
  }
}
