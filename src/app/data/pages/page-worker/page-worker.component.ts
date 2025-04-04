import { Component, OnInit, OnDestroy, Input } from '@angular/core';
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
import { TuiAlertService, tuiDialog } from '@taiga-ui/core';
import { WorkerDialogComponent } from '../../components/worker-dialog/worker-dialog.component';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-page-worker',
  imports: [
    CommonModule,
    CardWorkerComponent,
    RouterModule,
    NavigationComponent,
    HeaderComponent
  ],
  templateUrl: './page-worker.component.html',
  styleUrls: ['./page-worker.component.css'],
})
export class PageWorkerComponent implements OnInit, OnDestroy {
  @Input() workerInfo!: IWorker;
  workers: IWorker[] = [];
  offices: IOffice[] = [];
  positions: IPositionAtWork[] = [];
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;
  
private readonly workerDialog = tuiDialog(WorkerDialogComponent, {
    dismissible: true,
    label: 'Создать работника',
  });

  constructor(
    private workerRepository: WorkerRepositoryService,
    private officeRepository: OfficeRepositoryService,
    private positionRepository: PositionAtWorkRepositoryService,
    private alerts: TuiAlertService,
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
    



  openCreateWorkerDialog(): void {
      this.workerDialog({...this.workerInfo}).subscribe({
        next: (data) =>{
          this.handleWorkerData;
          console.log('Creating office with data:', JSON.stringify(data, null, 2));
        }, 
        complete: () => console.info('Worker dialog closed'),
        error:()=> this.handleError
      });
    }
  
    private handleWorkerData(data: IWorker): void {
      this.alerts
        .open('Работник успешно создан', { appearance: 'success' })
        .subscribe();
    }
  
    private handleError(message: string, error: any): void {
      console.error(message, error);
      this.alerts.open(message, { appearance: 'negative' }).subscribe();
    }
}
