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

  constructor(
    location: Location,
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
}
