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
} from '@taiga-ui/core';
import { TuiChevron, TuiFade } from '@taiga-ui/kit';
import {
  TuiCardLarge,
  TuiHeader,
  tuiLayoutIconsProvider,
  TuiNavigation,
} from '@taiga-ui/layout';
import { tuiAsPortal, TuiPortals, TuiRepeatTimes } from '@taiga-ui/cdk';
import { RouterModule } from '@angular/router';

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
  public isSidebarCollapsed = false;
  location: Location;

  constructor(location: Location) {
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
