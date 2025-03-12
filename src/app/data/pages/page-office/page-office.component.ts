import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { OfficeRepositoryService } from '../../../repositories/office-repository.service';
import { CommonModule } from '@angular/common';
import { CardOfficeComponent } from '../../components/card-office/card-office.component';
import { RouterModule } from '@angular/router';
import { IOffice } from '../../../interfaces/office';
import { NavigationComponent } from '../../components/navigation/navigation.component';

@Component({
  selector: 'app-page-office',
  imports: [
    CommonModule,
    CardOfficeComponent,
    RouterModule,
    NavigationComponent
  ],
  templateUrl: './page-office.component.html',
  styleUrls: ['./page-office.component.css'],
})
export class PageOfficeComponent implements OnInit, OnDestroy {
  offices: IOffice[] = [];
  officeNames: string[] = [];
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;

  constructor(private officeRepository: OfficeRepositoryService) {}

  ngOnInit(): void {
    console.log('Component initialized');
    this.loadOffices();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private loadOffices(): void {
    console.log('Loading offices...');
    this.sub = this.officeRepository.getAllOffices().subscribe({
      next: (officeList: IOffice[]) => {
        console.log('Offices loaded:', officeList);
        this.offices = officeList; // Сохраняем загруженные офисы
        this.officeNames = officeList
          .map(office => office.officeNum) // Получаем массив officeNum
          .filter((num): num is string => num !== undefined); // Фильтруем только строки
      },
      error: (error) => {
        console.error('Error loading offices:', error);
      }
    });
  }
  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
}  
