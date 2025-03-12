import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { CardTypePositionComponent } from '../../components/card-type-position/card-type-position.component';
import { CommonModule } from '@angular/common';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { TypePositionRepositoryService } from '../../../repositories/type-position-repository.service';
import { ITypePosition } from '../../../interfaces/type-position';

@Component({
  selector: 'app-page-type-position',
  standalone: true,
  imports: [CommonModule, CardTypePositionComponent, NavigationComponent],
  templateUrl: './page-type-position.component.html',
  styleUrls: ['./page-type-position.component.css']
})
export class PageTypePositionComponent implements OnInit, OnDestroy {
  typePositions: ITypePosition[] = [];
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;

  constructor(private typePositionRepository: TypePositionRepositoryService) {}

  ngOnInit(): void {
    this.loadTypePositions();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private loadTypePositions(): void {
    this.sub = this.typePositionRepository.getAllTypePositions().subscribe({
      next: (typePositionList: ITypePosition[]) => {
        this.typePositions = typePositionList;
      },
      error: (error) => {
        console.error('Error loading type positions:', error);
      }
    });
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
}
