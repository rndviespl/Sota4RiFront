import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { IOffice } from '../../../interfaces/office';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TuiAppearance, TuiButton } from '@taiga-ui/core';

@Component({
  selector: 'app-card-office',
  imports:[
    CommonModule,
    RouterModule
],
  templateUrl: './card-office.component.html',
  styleUrls: ['./card-office.component.css'],
})
export class CardOfficeComponent {
  @Input() officeInfo!: IOffice;
  @Output() officeSelected = new EventEmitter<IOffice>();
  @Output() editOffice = new EventEmitter<IOffice>();

  onSelectOffice() {
    this.officeSelected.emit(this.officeInfo);
  }

  onEditOffice() {
    this.editOffice.emit(this.officeInfo);
  }
}
