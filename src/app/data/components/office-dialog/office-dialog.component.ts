import { Component, inject, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TuiAutoFocus } from '@taiga-ui/cdk';
import { TuiAlertService, TuiButton, TuiDialogContext, TuiDialogService, TuiTextfield } from '@taiga-ui/core';
import { TuiDataListWrapper, TuiSlider, tuiInputDateOptionsProvider } from '@taiga-ui/kit';
import { TuiInputDateTimeModule, TuiInputModule, TuiSelectModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';
import { injectContext } from '@taiga-ui/polymorpheus';
import { IOffice } from "../../../interfaces/office";
import { OfficeRepositoryService } from '../../../repositories/office-repository.service';
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { IWorker } from '../../../interfaces/i-worker';
import { FilterByInputComponent } from '../filter-by-input/filter-by-input.component';
import { WorkerSelectionService } from '../../../services/worker-selection.service';

@Component({
  selector: 'app-office-dialog',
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
  templateUrl: './office-dialog.component.html',
  styleUrls: ['./office-dialog.component.css'],
  providers: [tuiInputDateOptionsProvider({ nativePicker: true })],
})
export class OfficeDialogComponent implements OnInit {
  @ViewChild('addressInput', { read: ElementRef }) addressInputRef!: ElementRef;

  private readonly alerts = inject(TuiAlertService);
  private readonly dialogs = inject(TuiDialogService);
  private readonly officeRepository = inject(OfficeRepositoryService);
  private readonly workerRepository = inject(WorkerRepositoryService);
  private readonly workerSelectionService = inject(WorkerSelectionService);

  public readonly context = injectContext<TuiDialogContext<IOffice, IOffice>>();

  protected readonly officeForm = new FormGroup({
    town: new FormControl(''),
    address: new FormControl('', Validators.required),
    officeNum: new FormControl(''),
    workersCount: new FormControl<number | null>(null),
    workerId: new FormControl<number | null>(null),
  });

  workerNames: string[] = [];
  filteredWorkerNames: string[] = [];
  workers: IWorker[] = [];
  workerNameToIdMap: Map<string, number> = new Map();
  searchQueryActive = false;

  protected get hasValue(): boolean {
    return this.officeForm.valid;
  }

  protected get data(): IOffice {
    return this.context.data;
  }

  ngOnInit(): void {
    if (this.data) {
      this.officeForm.patchValue(this.data);
    }
  }

  protected submit(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (this.hasValue) {
      const officeData = this.officeForm.value;

      // If updating, include the officeId
      if (this.data.officeId) {
        this.updateOffice({ ...officeData, officeId: this.data.officeId } as IOffice);
      } else {
        // If creating, exclude the officeId
        this.createOffice(officeData as IOffice);
      }
    } else {
      console.error('Form is invalid.');
    }
  }

  private createOffice(officeData: IOffice): void {
    this.officeRepository.createOffice(officeData).subscribe({
      next: (createdOffice) => {
        this.context.completeWith(createdOffice);
        this.showSuccess('Офис успешно создан.');
      },
      error: () => {
        this.showError('Ошибка при создании офиса.');
      },
    });
  }

  private updateOffice(officeData: IOffice): void {
    this.officeRepository.updateOffice(officeData.officeId, officeData).subscribe({
      next: () => {
        this.context.completeWith(this.data);
        this.showSuccess('Офис успешно обновлен.');
      },
      error: () => {
        this.showError('Ошибка при обновлении офиса.');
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
