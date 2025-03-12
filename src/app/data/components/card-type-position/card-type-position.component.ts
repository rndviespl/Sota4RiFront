import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ITypePosition } from '../../../interfaces/type-position';

@Component({
  selector: 'app-card-type-position',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-type-position.component.html',
  styleUrls: ['./card-type-position.component.css']
})
export class CardTypePositionComponent {
  @Input() typePositionInfo!: ITypePosition;
  @Output() typePositionSelected = new EventEmitter<ITypePosition>();
  @Output() editTypePosition = new EventEmitter<ITypePosition>();

  onSelectTypePosition() {
    this.typePositionSelected.emit(this.typePositionInfo);
  }

  onEditTypePosition() {
    this.editTypePosition.emit(this.typePositionInfo);
  }
}
