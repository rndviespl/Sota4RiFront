import { Component, EventEmitter, Input, Output, } from '@angular/core';
import { TuiAlertService, TuiIcon, TuiIconPipe } from '@taiga-ui/core';
import { switchMap, takeUntil } from 'rxjs';
import { Router,  } from '@angular/router';
import { PolymorpheusComponent } from '@taiga-ui/polymorpheus';
import { AlertDeleteComponent } from '../alert-delete/alert-delete.component';
import { IWorker } from '../../../interfaces/i-worker';
import { IOffice } from '../../../interfaces/office';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { ITypePosition } from '../../../interfaces/type-position';
import { IWorkShift } from '../../../interfaces/work-shift';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-icon-trash',
  imports: [ CommonModule,
    TuiIcon, TuiIconPipe,],
  templateUrl: './icon-trash.component.html',
  styleUrls: ['./icon-trash.component.css', 
     '../../styles/icon.css'
  ]
})
export class IconTrashComponent {
  @Input() item: any;
  
  @Input() officeInfo!: IOffice ;
  @Input() positionInfo!: IPositionAtWork ;
  @Input() typePositionInfo!: ITypePosition ;
  @Input() workShiftInfo!: IWorkShift;
  @Input() workerInfo!: IWorker ;
  @Output() responseAlert = new EventEmitter<boolean>();
  constructor(
    private alerts: TuiAlertService,
    private router: Router,
  ) { }

  protected showNotification(): void {
    const notification = this.alerts
      .open<boolean>(new PolymorpheusComponent(AlertDeleteComponent), {
        label: 'Вы уверены, что хотите удалить?',
        appearance: 'negative',
        autoClose: 0,
      })
      .pipe(
        switchMap((response) => {
          if (response) {
            this.responseAlert.emit(true);
            console.log(`Удаление карточки: ${this.item.name}`);
            return this.alerts.open(`Карточка "${this.item.name}" удалена.`, { label: 'Успех' });
          } else {
            return this.alerts.open(`Удаление карточки "${this.item.name}" отменено.`, { label: 'Информация' });
          }
        }),
        takeUntil(this.router.events),
      );


    notification.subscribe();
  }
}
