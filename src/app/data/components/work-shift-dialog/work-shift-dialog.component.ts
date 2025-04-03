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
import { WorkerSelectionService } from '../../../services/worker-selection.service';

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
  private readonly workerSelectionService = inject(WorkerSelectionService);

  public readonly context = injectContext<TuiDialogContext<IWorkShift, IWorkShift>>();

  protected readonly workShiftForm = new FormGroup({
    startShift: new FormControl([this.getCurrentTuiDay(), new TuiTime(9, 0)]),
    endShift: new FormControl([this.getCurrentTuiDay(), new TuiTime(18, 0)]),
    scheduledStartShift: new FormControl([this.getCurrentTuiDay(), new TuiTime(9, 0)]),
    scheduledEndShift: new FormControl([this.getCurrentTuiDay(), new TuiTime(18, 0)]),
    descriptionManualEntry: new FormControl(''),
    isCompleted: new FormControl(false),
    isStarted: new FormControl(false),
    workerId: new FormControl<number | null>(null),
  });

  workerNames: string[] = [];
  filteredWorkerNames: string[] = [];
  workers: IWorker[] = [];
  workerNameToIdMap: Map<string, number> = new Map();
  searchQueryActive = false;

  protected get hasValue(): boolean {
    return this.workShiftForm.valid;
  }

  protected get data(): IWorkShift {
    return this.context.data;
  }

  ngOnInit(): void {
    console.log(this.workShiftForm);
    this.loadWorkers();
  }

  private loadWorkers(): void {
    this.workerRepository.getAllWorkers().subscribe({
      next: (workers) => {
        console.log('Loaded Workers:', workers); // Log all loaded workers

        this.workers = workers;
        this.workerNames = workers.map(worker => `${worker.surname} ${worker.name} ${worker.patronymic}`);
        console.log('Worker Names:', this.workerNames); // Log the generated worker names

        this.filteredWorkerNames = this.workerNames;

        // Create a map of worker names to IDs
        this.workerNames.forEach((name, index) => {
          this.workerNameToIdMap.set(name, workers[index].workerId);
        });

        console.log('Worker Name to ID Map:', this.workerNameToIdMap); // Log the map of names to IDs
      },
      error: (error) => {
        console.error('Error loading workers:', error); // Log any errors that occur
      }
    });
  }

  protected submit(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (this.hasValue) {
      let workShiftData = this.workShiftForm.value;

      // Logging data before sending
      console.log('Form Data:', workShiftData);

      // Check and replace workerId if it's a string or undefined
      workShiftData.workerId = this.resolveWorkerId(workShiftData.workerId);

      // Create a new object with formatted dates
      const formattedWorkShiftData = {
        ...workShiftData,
        startShift: this.isValidDateArray(workShiftData.startShift) ? this.formatDate(workShiftData.startShift) : null,
        endShift: this.isValidDateArray(workShiftData.endShift) ? this.formatDate(workShiftData.endShift) : null,
        scheduledStartShift: this.isValidDateArray(workShiftData.scheduledStartShift) ? this.formatDate(workShiftData.scheduledStartShift) : null,
        scheduledEndShift: this.isValidDateArray(workShiftData.scheduledEndShift) ? this.formatDate(workShiftData.scheduledEndShift) : null,
        workerId: workShiftData.workerId, // Ensure workerId is a number
      };

      // Additional logging to verify the formatted data
      console.log('Formatted Data to be sent:', JSON.stringify(formattedWorkShiftData, null, 2));
      console.log('Worker ID Type:', typeof formattedWorkShiftData.workerId); // Should be 'number'

      if (this.data.workShiftId) {
        this.updateWorkShift(formattedWorkShiftData);
      } else {
        this.createWorkShiftFunc(formattedWorkShiftData);
      }
    } else {
      console.error('Worker ID is required.');
    }
  }

  private getCurrentTuiDay(): TuiDay {
    const now = new Date();
    return new TuiDay(now.getFullYear(), now.getMonth() + 1, now.getDate());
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
    // Handle worker search by name
    this.filteredWorkerNames = this.workerNames.filter(name =>
      name.toLowerCase().includes(query.toLowerCase())
    );
    console.log('Filtered Worker Names:', this.filteredWorkerNames);
  }

  onWorkerSelected(workerName: string): void {
    // Retrieve the worker ID using the map
    const workerId = this.workerNameToIdMap.get(workerName);
    if (workerId !== undefined) {
      // Set the worker ID in the form
      this.workShiftForm.get('workerId')?.setValue(workerId);
      console.log('Selected Worker ID:', workerId); // Log the selected worker ID
    } else {
      console.error('Worker not found:', workerName); // Log an error if the worker is not found
    }
  }

  private resolveWorkerId(workerId: number | string | null | undefined): number | null {
    if (workerId === undefined) {
      console.error('Worker ID is undefined.');
      return null;
    }
    if (typeof workerId === 'string') {
      const resolvedId = this.workerNameToIdMap.get(workerId);
      if (resolvedId !== undefined) {
        return resolvedId;
      } else {
        console.error('Worker ID not found for name:', workerId);
        return null;
      }
    }
    return workerId;
  }
}
