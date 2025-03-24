import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { WorkerRepositoryService } from '../../../repositories/worker-repository.service';
import { CommonModule } from '@angular/common';
import { CardWorkerComponent } from '../../components/card-worker/card-worker.component';
import { RouterModule } from '@angular/router';
import { IWorker } from '../../../interfaces/i-worker';
import { NavigationComponent } from '../../components/navigation/navigation.component';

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
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;

  constructor(private workerRepository: WorkerRepositoryService) {}

  ngOnInit(): void {
    console.log('Component initialized');
    this.loadWorkers();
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

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
}
