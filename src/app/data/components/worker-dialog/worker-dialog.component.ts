import { Component, inject, ViewChild, ElementRef, TemplateRef, OnInit } from '@angular/core';
import { FormControl, FormControlDirective, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TuiAutoFocus } from '@taiga-ui/cdk';
import { TuiAlertService, TuiButton, TuiDialogContext, TuiDialogService, TuiError, TuiTextfield } from '@taiga-ui/core';
import { TuiDataListWrapper, TuiFieldErrorPipe, TuiInputNumber, TuiSlider, tuiValidationErrorsProvider } from '@taiga-ui/kit';
import { TuiInputDateModule, TuiInputModule, TuiSelectModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';
import { injectContext } from '@taiga-ui/polymorpheus';
import { IWorker } from "../../../interfaces/i-worker";
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { TuiDay } from '@taiga-ui/cdk';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { FilterByInputComponent } from '../filter-by-input/filter-by-input.component';

@Component({
  selector: 'app-worker-edit-dialog',
  imports: [
    ReactiveFormsModule,
    TuiAutoFocus,
    TuiButton,
    TuiDataListWrapper,
    TuiInputDateModule,
    TuiInputModule,
    TuiSelectModule,
    TuiSlider,
    TuiTextfield,
    TuiTextfieldControllerModule,
    TuiInputNumber,
    AsyncPipe,
    JsonPipe,
    TuiError,
    TuiFieldErrorPipe,
    FilterByInputComponent
  ],
  templateUrl: './worker-dialog.component.html',
  styleUrls: ['./worker-dialog.component.css'],
  providers: [
    tuiValidationErrorsProvider({
      required: 'Required field',
    }),
  ],
})

export class WorkerDialogComponent implements OnInit {
  private readonly alerts = inject(TuiAlertService);
  private readonly dialogs = inject(TuiDialogService);
  private readonly workerRepository = inject(WorkerRepositoryService);

  public readonly context = injectContext<TuiDialogContext<IWorker, IWorker>>();

  protected readonly workerForm = new FormGroup({
    surname: new FormControl('', Validators.required),
    name: new FormControl('', Validators.required),
    patronymic: new FormControl('', Validators.required),
    starwork: new FormControl(this.getCurrentTuiDay(), Validators.required),
    endwork: new FormControl<TuiDay | null>(null),
    officeId: new FormControl<number | null>(null, Validators.required),
    positionId: new FormControl<number | null>(null, Validators.required,)
  });

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    if (this.context.data) {
      this.workerForm.patchValue({
        surname: this.context.data.surname || '',
        name: this.context.data.name || '',
        patronymic: this.context.data.patronymic || '',
        starwork: this.context.data.startDate || this.getCurrentTuiDay(),
        endwork: this.context.data.endDate || null,
        officeId: this.context.data.officeId || null,
        positionId: this.context.data.positionId || null
      });
    }
  }

  protected get hasValue(): boolean {
    return this.workerForm.valid;
  }

  private getCurrentTuiDay(): TuiDay {
    const now = new Date();
    return new TuiDay(now.getFullYear(), now.getMonth() + 1, now.getDate());
  }

  protected submit(): void {
    if (this.hasValue) {
      const workerData = this.workerForm.value;
      console.log('Form Data:', workerData);

      const formattedWorkerData: IWorker = {
        surname: workerData.surname!,
        name: workerData.name!,
        patronymic: workerData.patronymic!,
        startDate: workerData.starwork!,
        endDate: workerData.endwork || undefined,
        officeId: workerData.officeId!,
        positionId: workerData.positionId!,
        workerId: this.context.data?.workerId || 0,
      };

      console.log('Formatted Data to be sent:', JSON.stringify(formattedWorkerData, null, 2));

      if (this.context.data?.workerId) {
        this.updateWorker(formattedWorkerData);
      } else {
        this.createWorker(formattedWorkerData);
      }
    } else {
      console.error('Form is invalid.');
    }
  }

  private createWorker(formattedWorkerData: IWorker): void {
    this.workerRepository.createWorker(formattedWorkerData).subscribe({
      next: (createdWorker) => {
        this.context.completeWith(createdWorker);
        this.showSuccess('Работник успешно создан.');
      },
      error: () => {
        this.showError('Ошибка при создании работника.');
      },
    });
  }

  private updateWorker(formattedWorkerData: IWorker): void {
    this.workerRepository.updateWorker(this.context.data!.workerId, formattedWorkerData).subscribe({
      next: () => {
        this.context.completeWith(this.context.data);
        this.showSuccess('Работник успешно обновлен.');
      },
      error: () => {
        this.showError('Ошибка при обновлении работника.');
      },
    });
  }

  private showError(message: string): void {
    this.alerts.open(message, {
      label: 'Ошибка',
      appearance: 'negative',
      autoClose: 5000,
    }).subscribe();
  }

  private showSuccess(message: string): void {
    this.alerts.open(message, {
      label: 'Успех',
      appearance: 'success',
      autoClose: 5000,
    }).subscribe();
  }
}
