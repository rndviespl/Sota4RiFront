import { Component, inject, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TuiAutoFocus, TuiDay, TuiTime } from '@taiga-ui/cdk';
import { TuiAlertService, TuiButton, TuiDialogContext, TuiDialogService, TuiTextfield } from '@taiga-ui/core';
import { TuiDataListWrapper, TuiSlider, tuiInputDateOptionsProvider } from '@taiga-ui/kit';
import { TuiInputDateTimeModule, TuiInputModule, TuiSelectModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';
import { injectContext } from '@taiga-ui/polymorpheus';
import { IWorkShift } from "../../../interfaces/work-shift";
import { WorkShiftRepositoryService } from '../../../repositories/work-shift-repository.service';
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { IWorker } from '../../../interfaces/i-worker';
import { FilterByInputComponent } from '../filter-by-input/filter-by-input.component';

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
    FilterByInputComponent
  ],
  templateUrl: './work-shift-dialog.component.html',
  styleUrls: ['./work-shift-dialog.component.css'],
  providers: [tuiInputDateOptionsProvider({ nativePicker: true })],
})
export class WorkShiftDialogComponent implements OnInit {
  @ViewChild('descriptionInput', { read: ElementRef }) descriptionInputRef!: ElementRef;

  private readonly alerts = inject(TuiAlertService);
  private readonly dialogs = inject(TuiDialogService);
  private readonly workShiftRepository = inject(WorkShiftRepositoryService);
  private readonly workerRepository = inject(WorkerRepositoryService);

  public readonly context = injectContext<TuiDialogContext<IWorkShift, IWorkShift>>();

  protected readonly workShiftForm = new FormGroup({
    startShift: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
    endShift: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
    scheduledStartShift: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
    scheduledEndShift: new FormControl([new TuiDay(2017, 2, 15), new TuiTime(12, 30)]),
    descriptionManualEntry: new FormControl(''),
    isCompleted: new FormControl(false),
    isStarted: new FormControl(false),
    workerId: new FormControl<number | null>(null, Validators.required),
  });

  workerNames: string[] = [];
  filteredWorkerNames: string[] = [];
  workers: IWorker[] = [];
  searchQueryActive = false;

  protected get hasValue(): boolean {
    return this.workShiftForm.valid;
  }

  protected get data(): IWorkShift {
    return this.context.data;
  }

  ngOnInit(): void {
    this.loadWorkers();
  }

  private loadWorkers(): void {
    this.workerRepository.getAllWorkers().subscribe({
      next: (workers) => {
        this.workers = workers;
        this.workerNames = workers.map(worker => `${worker.surname} ${worker.name} ${worker.patronymic}`);
        this.filteredWorkerNames = this.workerNames;
      },
      error: (error) => {
        console.error('Error loading workers:', error);
      }
    });
  }

  protected submit(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (this.hasValue) {
      const workShiftData = this.workShiftForm.value;

      // Логирование данных перед отправкой
      console.log('Form Data:', workShiftData);

      // Создаем новый объект с отформатированными датами
      const formattedWorkShiftData = {
        ...workShiftData,
        startShift: this.isValidDateArray(workShiftData.startShift) ? this.formatDate(workShiftData.startShift) : null,
        endShift: this.isValidDateArray(workShiftData.endShift) ? this.formatDate(workShiftData.endShift) : null,
        scheduledStartShift: this.isValidDateArray(workShiftData.scheduledStartShift) ? this.formatDate(workShiftData.scheduledStartShift) : null,
        scheduledEndShift: this.isValidDateArray(workShiftData.scheduledEndShift) ? this.formatDate(workShiftData.scheduledEndShift) : null,
        workerId: workShiftData.workerId || null, // Убедитесь, что workerId не undefined
      };

      // Логирование отформатированных данных
      console.log('Formatted Data:', formattedWorkShiftData);

      if (this.data.workShiftId) {
        this.updateWorkShift(formattedWorkShiftData);
      } else {
        this.createWorkShiftFunc(formattedWorkShiftData);
      }
    }
  }

  private isValidDateArray(dateArray: any): dateArray is [TuiDay, TuiTime] {
    return Array.isArray(dateArray) && dateArray.length === 2 && dateArray[0] instanceof TuiDay && dateArray[1] instanceof TuiTime;
  }

  private formatDate(date: [TuiDay, TuiTime]): string {
    const day = date[0];
    const time = date[1];
    return `${day.year}-${String(day.month).padStart(2, '0')}-${String(day.day).padStart(2, '0')}T${String(time.hours).padStart(2, '0')}:${String(time.minutes).padStart(2, '0')}:00`;
  }

  private createWorkShiftFunc(workShiftData: any): void {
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

  onWorkerSearch(query: string): void {
    // Обработка поиска работника по имени
    this.filteredWorkerNames = this.workerNames.filter(name =>
      name.toLowerCase().includes(query.toLowerCase())
    );
    console.log('Filtered Worker Names:', this.filteredWorkerNames);
  }

  onWorkerSelected(workerName: string): void {
    // Найти workerId по имени
    const selectedWorker = this.workers.find(worker =>
      `${worker.surname} ${worker.name} ${worker.patronymic}` === workerName
    );

    if (selectedWorker) {
      this.workShiftForm.get('workerId')?.setValue(selectedWorker.workerId);
      console.log('Selected Worker ID:', selectedWorker.workerId);
    } else {
      console.error('Worker not found:', workerName);
    }
  }
}
