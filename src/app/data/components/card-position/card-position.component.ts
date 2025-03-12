import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { ITypePosition } from '../../../interfaces/type-position';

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

  onSelectPosition() {
    this.positionSelected.emit(this.positionInfo);
  }

  onEditPosition() {
    this.editPosition.emit(this.positionInfo);
  }
}
