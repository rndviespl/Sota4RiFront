import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { CommonModule } from '@angular/common';
import { CardWorkerComponent } from '../../components/card-worker/card-worker.component';
import { RouterModule } from '@angular/router';
import { IWorker } from '../../../interfaces/i-worker';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { OfficeRepositoryService } from '../../../repositories/office-repository.service';
import { PositionAtWorkRepositoryService } from '../../../repositories/position-at-work-repository.service';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { IOffice } from '../../../interfaces/office';

@Component({
  selector: 'app-page-worker',
  imports: [
    CommonModule,
    CardWorkerComponent,
    RouterModule,
    NavigationComponent
  ],
  templateUrl: './page-worker.component.html',
  styleUrls: ['./page-worker.component.css'],
})
export class PageWorkerComponent implements OnInit, OnDestroy {
  workers: IWorker[] = [];
  offices: IOffice[] = [];
  positions: IPositionAtWork[] = [];
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;

  constructor(
    private workerRepository: WorkerRepositoryService,
    private officeRepository: OfficeRepositoryService,
    private positionRepository: PositionAtWorkRepositoryService
  ) {}
  ngOnInit(): void {
    console.log('Component initialized');
    this.loadWorkers();
    this.loadOffices();
    this.loadPositions();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private loadWorkers(): void {
    console.log('Loading workers...');
    this.sub = this.workerRepository.getAllWorkers().subscribe({
      next: (workerList: IWorker[]) => {
        console.log('Workers loaded:', workerList);
        this.workers = workerList;
      },
      error: (error) => {
        console.error('Error loading workers:', error);
      }
    });
  }

  private loadOffices(): void {
    console.log('Loading offices...');
    this.sub = this.officeRepository.getAllOffices().subscribe({
      next: (officeList: IOffice[]) => {
        console.log('Offices loaded:', officeList);
        this.offices = officeList;
      },
      error: (error) => {
        console.error('Error loading offices:', error);
      }
    });
  }

  private loadPositions(): void {
    this.sub = this.positionRepository.getAllPositions().subscribe({
      next: (positionList: IPositionAtWork[]) => {
        this.positions = positionList;
      },
      error: (error) => {
        console.error('Error loading positions:', error);
      }
    });
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  getOfficeInfo(officeId: number): IOffice {
    const office = this.offices.find(o => o.officeId === officeId);
    return office ? office : { officeId: -1, town: 'Unknown', address: 'Unknown' }; // Provide a default value for officeId
  }
  
  getPositionInfo(positionId: number): IPositionAtWork {
    const position = this.positions.find(p => p.positionId === positionId);
    return position ? position : { positionId: -1, name: 'Unknown Position' }; // Provide a default value for positionId
  }
    
}
