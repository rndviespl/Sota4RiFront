import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { CardPositionComponent } from '../../components/card-position/card-position.component';
import { CommonModule } from '@angular/common';
import { PositionAtWorkRepositoryService } from '../../../repositories/position-at-work-repository.service';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { NavigationComponent } from '../../components/navigation/navigation.component';

@Component({
  selector: 'app-page-position',
  standalone: true,
  imports: [
    CommonModule, 
    CardPositionComponent,
    NavigationComponent
  ],
  templateUrl: './page-position.component.html',
  styleUrls: ['./page-position.component.css']
})
export class PagePositionComponent implements OnInit, OnDestroy {
  positions: IPositionAtWork[] = [];
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;

  constructor(private positionRepository: PositionAtWorkRepositoryService) {}

  ngOnInit(): void {
    this.loadPositions();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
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
}
