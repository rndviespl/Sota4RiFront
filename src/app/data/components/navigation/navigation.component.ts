import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectionStrategy,
  EventEmitter,
  Output,
  Input,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  TuiAppearance,
  TuiButton,
  TuiDropdownService,
  TuiTitle,
  tuiDialog,
  TuiAlertService,
  TuiIcon,
} from '@taiga-ui/core';
import { TuiChevron, TuiFade } from '@taiga-ui/kit';
import {
  TuiCardLarge,
  TuiHeader,
  tuiLayoutIconsProvider,
  TuiNavigation,
} from '@taiga-ui/layout';
import { tuiAsPortal, TuiDay, TuiPortals, TuiRepeatTimes } from '@taiga-ui/cdk';
import { RouterModule } from '@angular/router';
import { OfficeDialogComponent } from '../office-dialog/office-dialog.component';
import { PositionDialogComponent } from '../position-dialog/position-dialog.component';
import { TypePositionDialogComponent } from '../type-position-dialog/type-position-dialog.component';
import { WorkShiftDialogComponent } from '../work-shift-dialog/work-shift-dialog.component';
import { WorkerDialogComponent } from '../worker-dialog/worker-dialog.component';
import { IOffice } from '../../../interfaces/office';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { ITypePosition } from '../../../interfaces/type-position';
import { IWorkShift } from '../../../interfaces/work-shift';
import { IWorker } from '../../../interfaces/i-worker';
import { OfficeRepositoryService } from '../../../repositories/office-repository.service';
import { PositionAtWorkRepositoryService } from '../../../repositories/position-at-work-repository.service';
import { TypePositionRepositoryService } from '../../../repositories/type-position-repository.service';
import { WorkShiftRepositoryService } from '../../../repositories/work-shift-repository.service';
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';

@Component({
  standalone: true,
  selector: 'app-navigation',
  imports: [
    CommonModule,
    FormsModule,
    TuiAppearance,
    TuiButton,
    TuiChevron,
    TuiFade,
    RouterModule,
    TuiNavigation,
    WorkShiftDialogComponent,
    TuiIcon,
  ],
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    tuiLayoutIconsProvider({ grid: '@tui.align-justify' }),
    TuiDropdownService,
    tuiAsPortal(TuiDropdownService),
  ],
})
export class NavigationComponent extends TuiPortals {
  @Input() workShiftInfo!: IWorkShift;
  @Output() toggleSidebar = new EventEmitter<void>();
  protected open = true;
  public menuStates = {
    office: false,
    positionAtWork: false,
    typePosition: false,
    workShift: false,
    worker: false,
  };
  offices: IOffice[] = [];
  positionAtWorks: IPositionAtWork[] = [];
  typePositions: ITypePosition[] = [];
  workers: IWorker[] = [];

  public isSidebarCollapsed = false;
  location: Location;

  private readonly officeDialog = tuiDialog(OfficeDialogComponent, {
    dismissible: true,
    label: 'Создать офис',
  });

  private readonly positionDialog = tuiDialog(PositionDialogComponent, {
    dismissible: true,
    label: 'Создать позицию',
  });

  private readonly typePositionDialog = tuiDialog(TypePositionDialogComponent, {
    dismissible: true,
    label: 'Создать тип позиции',
  });

  private readonly workShiftDialog = tuiDialog(WorkShiftDialogComponent, {
    dismissible: true,
    label: 'Создать рабочую смену',
  });

  private readonly workerDialog = tuiDialog(WorkerDialogComponent, {
    dismissible: true,
    label: 'Создать работника',
  });

  constructor(
    location: Location,
    private officeRepository: OfficeRepositoryService,
    private positionAtWorkRepository: PositionAtWorkRepositoryService,
    private typePositionRepository: TypePositionRepositoryService,
    private workShiftRepository: WorkShiftRepositoryService,
    private workerRepository: WorkerRepositoryService,
    private alerts: TuiAlertService,
    private cd: ChangeDetectorRef
  ) {
    super();
    this.location = location;
  }

  toggleMenu(menu: keyof typeof this.menuStates): void {
    this.menuStates[menu] = !this.menuStates[menu];
  }

  handleToggle(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
    this.toggleSidebar.emit();
  }

  openCreateWorkShiftDialog(event: Event): void {
    event.stopPropagation();
    this.workShiftDialog(this.workShiftInfo).subscribe({
      next: (data) => {
        this.workShiftRepository.createWorkShift(data).subscribe({
          next: (response) => {
            console.log('Смена создана:', response);
            this.workShiftInfo = data;
            this.cd.markForCheck();
          },
          error: (error) => {
            this.handleError('Ошибка при создании смены', error);
          },
        });
      },
      complete: () => console.info('Work shift dialog closed'),
    });
  }


  openCreateWorkerDialog(): void {
    const worker: IWorker = {
      workerId: 0,
      positionId: 0,
      surname: '',
      name: '',
      patronymic: '',
      startDate: new TuiDay(2000, 1, 1),
      endDate: null,
      officeId: 0,
      office: [],
      position: []
    };
    this.workerDialog(worker).subscribe({
      next: (data: IWorker) => this.handleWorkerData(data),
      complete: () => console.info('Worker dialog closed'),
    });
  }

  private handleWorkerData(data: IWorker): void {
    this.alerts
      .open('Работник успешно создан или обновлен', { appearance: 'success' })
      .subscribe();
  }

  private handleError(message: string, error: any): void {
    console.error(message, error);
    this.alerts.open(message, { appearance: 'negative' }).subscribe();
  }
}
