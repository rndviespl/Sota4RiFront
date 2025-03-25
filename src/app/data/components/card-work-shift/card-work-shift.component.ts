import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IWorkShift } from "../../../interfaces/work-shift";
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-card-work-shift',
  imports: [CommonModule, RouterModule],
  templateUrl: './card-work-shift.component.html',
  styleUrls: ['./card-work-shift.component.css'],
})
export class CardWorkShiftComponent {
  @Input() workShiftInfo!: IWorkShift;
  @Output() workShiftSelected = new EventEmitter<IWorkShift>();

  onSelectWorkShift(): void {
    this.workShiftSelected.emit(this.workShiftInfo);
  }
}
