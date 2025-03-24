import { ElementRef, TemplateRef } from '@angular/core';
import { Component, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TuiAutoFocus } from '@taiga-ui/cdk';
import type { TuiDialogContext } from '@taiga-ui/core';
import { TuiAlertService, TuiButton, TuiDialogService, TuiTextfield } from '@taiga-ui/core';
import { TuiDataListWrapper, TuiSlider } from '@taiga-ui/kit';
import {
  TuiInputModule,
  TuiSelectModule,
  TuiTextfieldControllerModule,
} from '@taiga-ui/legacy';
import { injectContext } from '@taiga-ui/polymorpheus';
import { IWorker } from "../../../interfaces/i-worker";
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';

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

  public readonly context =
    injectContext<
      TuiDialogContext<IWorker, IWorker>
    >();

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
      error: (err) => {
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
      error: (err) => {
        this.showError('Ошибка при обновлении работника.');
      },
    });
  }

  protected showDialog(content: TemplateRef<TuiDialogContext>): void {
    this.dialogs.open(content, { dismissible: true }).subscribe();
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
        label: 'Успех',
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
        this.data.startDate = new Date(finalValue);
        break;
      case 'endDateInput':
        this.data.endDate = new Date(finalValue);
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
