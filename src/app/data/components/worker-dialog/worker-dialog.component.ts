import { Component, inject, ViewChild, ElementRef, TemplateRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TuiAutoFocus } from '@taiga-ui/cdk';
import { TuiAlertService, TuiButton, TuiDialogContext, TuiDialogService, TuiTextfield } from '@taiga-ui/core';
import { TuiDataListWrapper, TuiSlider } from '@taiga-ui/kit';
import { TuiInputModule, TuiSelectModule, TuiTextfieldControllerModule, TuiInputDateModule } from '@taiga-ui/legacy';
import { injectContext } from '@taiga-ui/polymorpheus';
import { IWorker } from "../../../interfaces/i-worker";
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { TuiDay } from '@taiga-ui/cdk';
import { TuiNamedDay} from '@taiga-ui/legacy';

@Component({
  selector: 'app-worker-edit-dialog',
  imports: [
    FormsModule,
    TuiAutoFocus,
    TuiButton,
    TuiDataListWrapper,
    TuiInputModule,
    TuiSelectModule,
    TuiSlider,
    TuiTextfield,
    TuiTextfieldControllerModule,
    TuiInputDateModule,
  ],
  templateUrl: './worker-dialog.component.html',
  styleUrls: ['./worker-dialog.component.css'],
})
export class WorkerDialogComponent {
  @ViewChild('surnameInput', { read: ElementRef }) surnameInputRef!: ElementRef;
  @ViewChild('nameInput', { read: ElementRef }) nameInputRef!: ElementRef;
  @ViewChild('patronymicInput', { read: ElementRef }) patronymicInputRef!: ElementRef;
  @ViewChild('startDateInput', { read: ElementRef }) startDateInputRef!: ElementRef;
  @ViewChild('endDateInput', { read: ElementRef }) endDateInputRef!: ElementRef;
  @ViewChild('officeIdInput', { read: ElementRef }) officeIdInputRef!: ElementRef;
  @ViewChild('positionIdInput', { read: ElementRef }) positionIdInputRef!: ElementRef;

  private readonly alerts = inject(TuiAlertService);
  private readonly dialogs = inject(TuiDialogService);
  private readonly workerRepository = inject(WorkerRepositoryService);

  public readonly context = injectContext<TuiDialogContext<IWorker, IWorker>>();

  protected from: TuiDay | null = null;
  protected to: TuiDay | null = null;
  protected min = new TuiDay(2017, 9, 4);
  protected max = TuiDay.currentLocal();
  protected items: any[] = []; // Populate this with actual data as needed

  protected get hasValue(): boolean {
    return this.data.surname.trim() !== '' && this.data.name.trim() !== '';
  }

  protected get data(): IWorker {
    return this.context.data;
  }

  protected submit(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    if (this.hasValue) {
      if (this.data.workerId) {
        this.updateWorker();
      } else {
        this.createWorker();
      }
    }
  }

  private createWorker(): void {
    this.workerRepository.createWorker(this.data).subscribe({
      next: (createdWorker) => {
        this.context.completeWith(createdWorker);
        this.showSuccess('Работник успешно создан.');
      },
      error: () => {
        this.showError('Ошибка при создании работника.');
      },
    });
  }

  private updateWorker(): void {
    this.workerRepository.updateWorker(this.data.workerId, this.data).subscribe({
      next: () => {
        this.context.completeWith(this.data);
        this.showSuccess('Работник успешно обновлен.');
      },
      error: () => {
        this.showError('Ошибка при обновлении работника.');
      },
    });
  }

  protected showDialog(content: TemplateRef<TuiDialogContext>): void {
    this.dialogs.open(content, {
      dismissible: true
    }).subscribe();
  }

  private showWarning(message: string): void {
    this.alerts
      .open(message, {
        label: 'Предупреждение',
        appearance: 'warning',
        autoClose: 5000,
      })
      .subscribe();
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
        label: 'Восхитительно',
        appearance: 'success',
        autoClose: 5000,
      })
      .subscribe();
  }

  protected onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const maxLength = 200;
    const finalValue = this.checkLengthAndWarn(input.value, maxLength);

    input.value = finalValue;
    // Update the corresponding field in the data object
    switch (input.id) {
      case 'surnameInput':
        this.data.surname = finalValue;
        break;
      case 'nameInput':
        this.data.name = finalValue;
        break;
      case 'patronymicInput':
        this.data.patronymic = finalValue;
        break;
      case 'startDateInput':
        const startDate = new Date(finalValue);
        if (isNaN(startDate.getTime())) {
          console.error('Invalid start date:', finalValue);
          this.showError('Некорректная дата начала работы.');
        } else {
          this.data.startDate = TuiDay.fromUtcNativeDate(startDate);
        }
        break;
      case 'endDateInput':
        const endDate = new Date(finalValue);
        if (isNaN(endDate.getTime())) {
          console.error('Invalid end date:', finalValue);
          this.showError('Некорректная дата окончания работы.');
        } else {
          this.data.endDate = TuiDay.fromUtcNativeDate(endDate);
        }
        break;
      case 'officeIdInput':
        this.data.officeId = Number(finalValue);
        break;
      case 'positionIdInput':
        this.data.positionId = Number(finalValue);
        break;
    }
  }

  private checkLengthAndWarn(value: string, maxLength: number, warningThreshold: number = 15): string {
    if (value.length > maxLength) {
      this.showError(`Вы превышаете допустимую длину в ${maxLength} символов, добавление новых символов невозможно.`);
      return value.slice(0, maxLength);
    } else if (value.length > maxLength - warningThreshold) {
      this.showWarning(`Вы приближаетесь к границе по длине символов. Осталось ${maxLength - value.length} символов.`);
    }
    return value;
  }

  protected moveFocus(targetInput: ElementRef): void {
    targetInput.nativeElement.querySelector('input').focus();
  }
}
