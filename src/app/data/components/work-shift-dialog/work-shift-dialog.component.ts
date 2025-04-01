import { Component, inject, ViewChild, ElementRef } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TuiAutoFocus, TuiDay, TuiTime } from '@taiga-ui/cdk';
import { TuiAlertService, TuiButton, TuiDialogContext, TuiDialogService, TuiTextfield } from '@taiga-ui/core';
import { TuiDataListWrapper, TuiSlider, tuiInputDateOptionsProvider } from '@taiga-ui/kit';
import { TuiInputDateTimeModule, TuiInputModule, TuiSelectModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';
import { injectContext } from '@taiga-ui/polymorpheus';
import { IWorkShift } from "../../../interfaces/work-shift";
import { WorkShiftRepositoryService } from '../../../repositories/work-shift-repository.service';

@Component({
  selector: 'app-work-shift-dialog',
  imports: [
    ReactiveFormsModule,
    TuiAutoFocus,
    TuiButton,
    TuiDataListWrapper,
    TuiInputModule,
    TuiSelectModule,
    TuiSlider,
    TuiTextfield,
    TuiTextfieldControllerModule,
    TuiInputDateTimeModule,
  ],
  templateUrl: './work-shift-dialog.component.html',
  styleUrls: ['./work-shift-dialog.component.css'],
  providers: [tuiInputDateOptionsProvider({ nativePicker: true })],
})
export class WorkShiftDialogComponent {
  @ViewChild('descriptionInput', { read: ElementRef }) descriptionInputRef!: ElementRef;

  protected readonly testForm = new FormGroup({
    testValue: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
});

public readonly min = new TuiDay(2017, 2, 25);

public readonly max = new TuiDay(2040, 2, 20);

  private readonly alerts = inject(TuiAlertService);
  private readonly dialogs = inject(TuiDialogService);
  private readonly workShiftRepository = inject(WorkShiftRepositoryService);

  public readonly context = injectContext<TuiDialogContext<IWorkShift, IWorkShift>>();

  protected readonly workShiftForm = new FormGroup({
    startShift: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
    endShift: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
    scheduledStartShift: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
    scheduledEndShift: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
    descriptionManualEntry: new FormControl(''),
    isCompleted: new FormControl(false),
    isStarted: new FormControl(false),
  });

  protected get hasValue(): boolean {
    return this.workShiftForm.valid;
  }

  protected get data(): IWorkShift {
    return this.context.data;
  }

  protected submit(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (this.hasValue) {
      const workShiftData = this.workShiftForm.value;
      if (this.data.workShiftId) {
        this.updateWorkShift(workShiftData);
      } else {
        this.createWorkShift(workShiftData);
      }
    }
  }

  private createWorkShift(workShiftData: any): void {
    this.workShiftRepository.createWorkShift(workShiftData).subscribe({
      next: (createdWorkShift) => {
        this.context.completeWith(createdWorkShift);
        this.showSuccess('Смена успешно создана.');
      },
      error: () => {
        this.showError('Ошибка при создании смены.');
      },
    });
  }

  private updateWorkShift(workShiftData: any): void {
    this.workShiftRepository.updateWorkShift(this.data.workShiftId, workShiftData).subscribe({
      next: () => {
        this.context.completeWith(this.data);
        this.showSuccess('Смена успешно обновлена.');
      },
      error: () => {
        this.showError('Ошибка при обновлении смены.');
      },
    });
  }

  private showError(message: string): void {
    this.alerts
      .open(message, {
        label: 'Ошибка',
        appearance: 'negative',
        autoClose: 5000,
      })
      .subscribe();
  }

  private showSuccess(message: string): void {
    this.alerts
      .open(message, {
        label: 'Успех',
        appearance: 'success',
        autoClose: 5000,
      })
      .subscribe();
  }
}
