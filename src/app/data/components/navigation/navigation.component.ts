import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectionStrategy,
  EventEmitter,
  Output,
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
    TuiNavigation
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
  @Output() toggleSidebar = new EventEmitter<void>();
  protected open = true;
  public menuStates = {
    office: false,
    positionAtWork: false,
    typePosition: false,
    workShift: false,
    worker: false,
  };
  offices:IOffice[]=[];
  positionAtWorks:IPositionAtWork[]=[];
  typePositions:ITypePosition[]=[];
  workers:IWorker[]=[];

   office: IOffice = {
    officeId: 0,
    address: '',
    town: '',
    officeNum: '',
    workersCount: 0,
    workers: [] // This can be populated with IWorker[] if needed
};

 positionAtWork: IPositionAtWork = {
    positionId: 0,
    name: '',
    typeId: undefined,
    salaryPerMonth: undefined,
    type: undefined, // This can be populated with ITypePosition if needed
    workers: [] // This can be populated with IWorker[] if needed
};

 typePosition: ITypePosition = {
    typeId: 0,
    name: '',
    positionAtWorks: [] // This can be populated with IPositionAtWork[] if needed
};

worker: IWorker = {
  workerId: 0,
  positionId: 0,
  surname: '',
  name: '',
  patronymic: '',
  startDate: new TuiDay(2000, 1, 1), // Provide a default date
  endDate: null, // Set to null if it's optional or provide a default date
  officeId: 0,
  office: [], // This can be populated with IOffice[] if needed
  position: [] // This can be populated with IPositionAtWork[] if needed
};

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
    private officeRepositoryService: OfficeRepositoryService,
    private positionAtWorkRepositoryService: PositionAtWorkRepositoryService,
    private typePositionRepositoryService: TypePositionRepositoryService,
    private workShiftRepositoryService: WorkShiftRepositoryService,
    private workerRepositoryService: WorkerRepositoryService,
    private alerts: TuiAlertService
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

//   openCreateOfficeDialog(): void {
//     this.officeDialog(this.office).subscribe({
//         next: (data: IOffice) => this.handleCreateOfficeData(data),
//         complete: () => console.info('Office dialog closed'),
//     });
// }

// openCreatePositionDialog(): void {
//     this.positionDialog(this.positionAtWork).subscribe({
//         next: (data: IPositionAtWork) => this.handleCreatePositionData(data),
//         complete: () => console.info('Position dialog closed'),
//     });
// }

// openCreateTypePositionDialog(): void {
//     this.typePositionDialog(this.typePosition).subscribe({
//         next: (data: ITypePosition) => this.handleCreateTypePositionData(data),
//         complete: () => console.info('Type position dialog closed'),
//     });
// }

// openCreateWorkShiftDialog(): void {
//     this.workShiftDialog(this.workShift).subscribe({
//         next: (data: IWorkShift) => this.handleCreateWorkShiftData(data),
//         complete: () => console.info('Work shift dialog closed'),
//     });
// }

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



  private handleCreateOfficeData(data: IOffice): void {
    if (this.isOfficeNameExists(data.address)) {
      this.alerts
        .open('Ошибка: Офис с таким именем уже существует', {
          appearance: 'negative',
        })
        .subscribe();
      return;
    }
    this.createOffice(data);
  }

  private handleCreatePositionData(data: IPositionAtWork): void {
    if (this.isPositionNameExists(data.name)) {
      this.alerts
        .open('Ошибка: Позиция с таким именем уже существует', {
          appearance: 'negative',
        })
        .subscribe();
      return;
    }
    this.createPosition(data);
  }

  private handleCreateTypePositionData(data: ITypePosition): void {
    if (this.isTypePositionNameExists(data.name)) {
      this.alerts
        .open('Ошибка: Тип позиции с таким именем уже существует', {
          appearance: 'negative',
        })
        .subscribe();
      return;
    }
    this.createTypePosition(data);
  }

  private handleCreateWorkShiftData(data: IWorkShift): void {
    // if (this.isWorkShiftNameExists(data.name)) {
    //   this.alerts
    //     .open('Ошибка: Рабочая смена с таким именем уже существует', {
    //       appearance: 'negative',
    //     })
    //     .subscribe();
    //   return;
    // }
    this.createWorkShift(data);
  }

  private handleCreateWorkerData(data: IWorker): void {
    if (this.isWorkerNameExists(data.name)) {
      this.alerts
        .open('Ошибка: Работник с таким именем уже существует', {
          appearance: 'negative',
        })
        .subscribe();
      return;
    }
    this.createWorker(data);
  }

  private createOffice(office: IOffice): void {
    this.officeRepositoryService.createOffice(office).subscribe({
      next: (createdOffice) => {
        console.log('Office created:', createdOffice);
        this.alerts
          .open('Офис успешно создан', { appearance: 'success' })
          .subscribe();
      },
      error: (err) => {
        console.error('Error creating office:', err);
        this.handleError(err);
      },
    });
  }

  private createPosition(position: IPositionAtWork): void {
    this.positionAtWorkRepositoryService.createPosition(position).subscribe({
      next: (createdPosition) => {
        console.log('Position created:', createdPosition);
        this.alerts
          .open('Позиция успешно создана', { appearance: 'success' })
          .subscribe();
      },
      error: (err) => {
        console.error('Error creating position:', err);
        this.handleError(err);
      },
    });
  }

  private createTypePosition(typePosition: ITypePosition): void {
    this.typePositionRepositoryService.createTypePosition(typePosition).subscribe({
      next: (createdTypePosition) => {
        console.log('Type position created:', createdTypePosition);
        this.alerts
          .open('Тип позиции успешно создан', { appearance: 'success' })
          .subscribe();
      },
      error: (err) => {
        console.error('Error creating type position:', err);
        this.handleError(err);
      },
    });
  }

  private createWorkShift(workShift: IWorkShift): void {
    this.workShiftRepositoryService.createWorkShift(workShift).subscribe({
      next: (createdWorkShift) => {
        console.log('Work shift created:', createdWorkShift);
        this.alerts
          .open('Рабочая смена успешно создана', { appearance: 'success' })
          .subscribe();
      },
      error: (err) => {
        console.error('Error creating work shift:', err);
        this.handleError(err);
      },
    });
  }

  private createWorker(worker: IWorker): void {
    this.workerRepositoryService.createWorker(worker).subscribe({
      next: (createdWorker) => {
        console.log('Worker created:', createdWorker);
        this.alerts
          .open('Работник успешно создан', { appearance: 'success' })
          .subscribe();
      },
      error: (err) => {
        console.error('Error creating worker:', err);
        this.handleError(err);
      },
    });
  }

  private isOfficeNameExists(address: string): boolean {
    return this.offices.some((office) => office.address === address);
}


  private isPositionNameExists(name: string): boolean {
    return this.positionAtWorks.some((positionAtWork) => positionAtWork.name === name);
  }

  private isTypePositionNameExists(name: string): boolean {
    return this.typePositions.some((typePosition) => typePosition.name === name);
  }

  private isWorkerNameExists(name: string): boolean {
    return this.workers.some((worker) => worker.name === name);
  }

  private handleError(error: any): void {
    const userFriendlyMessage = 'Произошла ошибка. Пожалуйста, попробуйте снова позже. 😊';
    this.alerts.open(userFriendlyMessage, { appearance: 'negative' }).subscribe();
  }
}
