import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { Subscription } from 'rxjs';
import { OfficeRepositoryService } from '../../../repositories/office-repository.service';
import { CommonModule } from '@angular/common';
import { CardOfficeComponent } from '../../components/card-office/card-office.component';
import { RouterModule } from '@angular/router';
import { IOffice } from '../../../interfaces/office';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { HeaderComponent } from '../../components/header/header.component';
import { OfficeDialogComponent } from '../../components/office-dialog/office-dialog.component';
import { tuiDialog } from '@taiga-ui/core';

@Component({
  selector: 'app-page-office',
  imports: [
    CommonModule,
    CardOfficeComponent,
    RouterModule,
    NavigationComponent,
    HeaderComponent,
    OfficeDialogComponent
  ],
  templateUrl: './page-office.component.html',
  styleUrls: ['./page-office.component.css'],
})
export class PageOfficeComponent implements OnInit, OnDestroy {
  @Input() officeInfo!: IOffice;
  offices: IOffice[] = [];
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;

  private readonly officeDialog = tuiDialog(OfficeDialogComponent, {
    dismissible: true,
    label: 'Создать офис',
  });

  constructor(private officeRepository: OfficeRepositoryService) { }

  ngOnInit(): void {
    this.loadOffices();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private loadOffices(): void {
    this.sub = this.officeRepository.getAllOffices().subscribe({
      next: (officeList: IOffice[]) => {
        this.offices = officeList;
      },
      error: (error) => {
        console.error('Error loading offices:', error);
      }
    });
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  openCreateOfficeDialog(): void {
    this.officeDialog({ ...this.officeInfo }).subscribe({
      next: (data) => {
        console.log('Creating office with data:', JSON.stringify(data, null, 2));
      },
      complete: () => {
        this.loadOffices();
        console.info('Office dialog closed');
      }
    });
  }

  onOfficeSelected(office: IOffice): void {
    // Handle office selection if needed
    console.log('Office selected:', office);
  }
}
