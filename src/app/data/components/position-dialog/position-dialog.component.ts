import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TuiAlertService, TuiButton, TuiDialogContext, TuiTextfield } from '@taiga-ui/core';
import { TuiDataListWrapper } from '@taiga-ui/kit';
import { TuiInputModule, TuiTextfieldControllerModule } from '@taiga-ui/legacy';
import { injectContext } from '@taiga-ui/polymorpheus';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { ITypePosition } from '../../../interfaces/type-position';
import { PositionAtWorkRepositoryService } from '../../../repositories/position-at-work-repository.service';
import { TypePositionRepositoryService } from '../../../repositories/type-position-repository.service';
import { CommonModule } from '@angular/common';
import { FilterByInputComponent } from '../filter-by-input/filter-by-input.component';

@Component({
  selector: 'app-position-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TuiButton,
    TuiDataListWrapper,
    TuiInputModule,
    TuiTextfield,
    TuiTextfieldControllerModule,
    FilterByInputComponent,
  ],
  templateUrl: './position-dialog.component.html',
  styleUrls: ['./position-dialog.component.css'],
})
export class PositionDialogComponent implements OnInit {
  private readonly alerts = inject(TuiAlertService);
  private readonly positionRepository = inject(PositionAtWorkRepositoryService);
  private readonly typePositionRepository = inject(TypePositionRepositoryService);
  public readonly context = injectContext<TuiDialogContext<IPositionAtWork, IPositionAtWork>>();

  public positionForm = new FormGroup({
    name: new FormControl('', Validators.required),
    typeId: new FormControl<number | null>(null, Validators.required),
    salaryPerMonth: new FormControl<number | null>(null),
  });

  typePositions: ITypePosition[] = [];
  typePositionNames: string[] = [];
  typePositionNameToIdMap: Map<string, number> = new Map();

  ngOnInit(): void {
    this.loadTypePositions();
    if (this.context.data) {
      this.positionForm.patchValue(this.context.data);
    }
  }

  private loadTypePositions(): void {
    this.typePositionRepository.getAllTypePositions().subscribe({
      next: (types) => {
        this.typePositions = types;
        this.typePositionNames = types.map(type => type.name);
        this.typePositionNames.forEach((name, index) => {
          this.typePositionNameToIdMap.set(name, types[index].typeId);
        });
      },
      error: (error) => {
        console.error('Error loading type positions:', error);
      },
    });
  }

  onTypePositionSearch(query: string): void {
    this.typePositionNames = this.typePositions
      .map(type => type.name)
      .filter(name => name.toLowerCase().includes(query.toLowerCase()));
  }

  submit(): void {
    if (this.positionForm.valid) {
      const positionData: IPositionAtWork = {
        positionId: this.context.data?.positionId || 0,
        name: this.positionForm.value.name!,
        typeId: this.resolveTypePositionId(this.positionForm.value.typeId!),
        salaryPerMonth: this.positionForm.value.salaryPerMonth ?? undefined,
      };
      if (this.context.data?.positionId) {
        this.updatePosition(positionData);
      } else {
        this.createPosition(positionData);
      }
    } else {
      this.showError('Пожалуйста, заполните все обязательные поля.');
    }
  }

  private resolveTypePositionId(typeId: number | string | null): number | undefined {
    if (typeof typeId === 'string') {
      const resolvedId = this.typePositionNameToIdMap.get(typeId);
      if (resolvedId !== undefined) {
        return resolvedId;
      } else {
        console.error('Type ID not found for name:', typeId);
        return undefined;
      }
    }
    return typeId !== null ? typeId : undefined;
  }

  private createPosition(positionData: IPositionAtWork): void {
    this.positionRepository.createPosition(positionData).subscribe({
      next: (createdPosition) => {
        this.context.completeWith(createdPosition);
        this.showSuccess('Должность успешно создана.');
      },
      error: () => {
        this.showError('Ошибка при создании должности.');
      },
    });
  }

  private updatePosition(positionData: IPositionAtWork): void {
    this.positionRepository.updatePosition(positionData.positionId, positionData).subscribe({
      next: () => {
        this.context.completeWith(positionData);
        this.showSuccess('Должность успешно обновлена.');
      },
      error: () => {
        this.showError('Ошибка при обновлении должности.');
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
