import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { ITypePosition } from '../../../interfaces/type-position';
import { tuiDialog } from '@taiga-ui/core';
import { PositionDialogComponent } from '../position-dialog/position-dialog.component';
import { PositionAtWorkRepositoryService } from '../../../repositories/position-at-work-repository.service';

@Component({
  selector: 'app-card-position',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-position.component.html',
  styleUrls: ['./card-position.component.css']
})
export class CardPositionComponent {
  @Input() positionInfo!: IPositionAtWork;
  @Input() typePositionInfo!: ITypePosition;
  @Output() positionSelected = new EventEmitter<IPositionAtWork>();
  @Output() editPosition = new EventEmitter<IPositionAtWork>();

  constructor(private positionRepository: PositionAtWorkRepositoryService) {}

  onSelectPosition(): void {
    this.positionSelected.emit(this.positionInfo);
  }

  private readonly dialog = tuiDialog(PositionDialogComponent, {
    dismissible: true,
    label: 'Редактировать должность',
  });

  // openEditPositionDialog(event: Event): void {
  //   event.stopPropagation();
  //   // Открываем диалог без передачи данных напрямую
  //   this.dialog().subscribe({
  //     next: (data) => {
  //       if (data) {
  //         this.positionRepository.updatePosition(data.positionId, data).subscribe({
  //           next: (response) => {
  //             console.log('Должность обновлена:', response);
  //             this.positionInfo = data;
  //           },
  //           error: (error) => {
  //             this.handleError('Ошибка при обновлении должности', error);
  //           },
  //         });
  //       }
  //     },
  //     complete: () => console.info('Dialog closed'),
  //   });
  // }

  private handleError(message: string, error: any): void {
    console.error(message, error);
  }

  onDeletePosition(event: Event): void {
    event.stopPropagation();
    this.positionRepository.deletePosition(this.positionInfo.positionId).subscribe({
      next: () => this.handlePositionDeletion(),
      error: (error) => this.handleError('Ошибка при удалении должности', error),
    });
  }

  private handlePositionDeletion(): void {
    console.log(`Должность "${this.positionInfo.positionId}" удалена.`);
    this.positionSelected.emit(this.positionInfo);
  }
}
