import { Component, inject, ViewChild, ElementRef, TemplateRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TuiAutoFocus } from '@taiga-ui/cdk';
import { TuiAlertService, TuiButton, TuiDialogContext, TuiDialogService, TuiTextfield } from '@taiga-ui/core';
import { TuiDataListWrapper, TuiSlider } from '@taiga-ui/kit';
import { TuiInputModule, TuiSelectModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';
import { injectContext } from '@taiga-ui/polymorpheus';
import { IWorker } from "../../../interfaces/i-worker";
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { TuiDay } from '@taiga-ui/cdk';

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

  protected onInput(event: Event, type: string): void {
    const input = event.target as HTMLInputElement;
    let finalValue = input.value;

    // Apply date-specific logic only to date input fields
    if (type === 'startDate' || type === 'endDate') {
      finalValue = this.sanitizeAndFormatDateInput(finalValue);
      if (this.validateDateFormat(finalValue)) {
        const date = this.convertToTuiDay(finalValue);
        if (date) {
          if (type === 'startDate') {
            this.data.startDate = date;
          } else if (type === 'endDate') {
            this.data.endDate = date;
          }
        } else {
          this.showError('Некорректная дата.');
        }
      } else {
        this.showError('Некорректный формат даты. Используйте формат dd.mm.yyyy.');
      }
    }

    input.value = finalValue;
    // Update the corresponding field in the data object
    switch (type) {
      case 'surname':
        this.data.surname = finalValue;
        break;
      case 'name':
        this.data.name = finalValue;
        break;
      case 'patronymic':
        this.data.patronymic = finalValue;
        break;
      case 'officeId':
        this.data.officeId = Number(finalValue);
        break;
      case 'positionId':
        this.data.positionId = Number(finalValue);
        break;
    }
  }

  protected onPaste(event: ClipboardEvent, type: string): void {
    const input = event.target as HTMLInputElement;
    event.preventDefault();
    const pastedText = event.clipboardData?.getData('text/plain') || '';
    let sanitizedText = pastedText;

    // Apply date-specific logic only to date input fields
    if (type === 'startDate' || type === 'endDate') {
      sanitizedText = this.sanitizeAndFormatDateInput(sanitizedText);
      if (this.validateDateFormat(sanitizedText)) {
        const date = this.convertToTuiDay(sanitizedText);
        if (date) {
          if (type === 'startDate') {
            this.data.startDate = date;
          } else if (type === 'endDate') {
            this.data.endDate = date;
          }
        } else {
          this.showError('Некорректная дата.');
        }
      } else {
        this.showError('Некорректный формат даты. Используйте формат dd.mm.yyyy.');
      }
    }

    input.value = sanitizedText;
    const inputEvent = new Event('input', { bubbles: true });
    input.dispatchEvent(inputEvent);
  }

  private sanitizeAndFormatDateInput(value: string): string {
    // Remove any non-numeric characters except dots and limit length to 10
    let sanitizedValue = value.replace(/[^0-9]/g, '');

    // Insert dots automatically
    if (sanitizedValue.length > 2) {
      sanitizedValue = sanitizedValue.slice(0, 2) + '.' + sanitizedValue.slice(2);
    }
    if (sanitizedValue.length > 5) {
      sanitizedValue = sanitizedValue.slice(0, 5) + '.' + sanitizedValue.slice(5);
    }

    return sanitizedValue;
  }

  private convertToTuiDay(dateString: string): TuiDay | null {
    const [day, month, year] = dateString.split('.').map(Number);
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
      return null;
    }
    return new TuiDay(year, month - 1, day); // TuiDay expects month to be 0-indexed
  }

  private validateDateFormat(value: string): boolean {
    const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/;
    if (!dateRegex.test(value)) {
      return false;
    }

    const [day, month, year] = value.split('.').map(Number);
    if (year > 2099 || month > 12 || day > 31 || (month === 2 && day > 29) ||
        (month === 2 && day === 29 && !this.isLeapYear(year))) {
      return false;
    }

    return true;
  }

  private isLeapYear(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  }

  protected moveFocus(targetInput: ElementRef): void {
    targetInput.nativeElement.querySelector('input').focus();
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
