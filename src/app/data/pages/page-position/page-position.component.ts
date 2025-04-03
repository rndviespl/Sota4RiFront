import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { Subscription } from 'rxjs';
import { CardPositionComponent } from '../../components/card-position/card-position.component';
import { CommonModule } from '@angular/common';
import { PositionAtWorkRepositoryService } from '../../../repositories/position-at-work-repository.service';
import { IPositionAtWork } from '../../../interfaces/position-at-work';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { TuiAlertService, tuiDialog } from '@taiga-ui/core';
import { PositionDialogComponent } from '../../components/position-dialog/position-dialog.component';
import { ITypePosition } from '../../../interfaces/type-position';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-page-position',
  standalone: true,
  imports: [
    CommonModule,
    CardPositionComponent,
    NavigationComponent,
    HeaderComponent
  ],
  templateUrl: './page-position.component.html',
  styleUrls: ['./page-position.component.css']
})
export class PagePositionComponent implements OnInit, OnDestroy {
  @Input() positionInfo!: IPositionAtWork;
  @Input() typePositionInfo!: ITypePosition;
  positions: IPositionAtWork[] = [];
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;

  private readonly positionDialog = tuiDialog(PositionDialogComponent, {
    dismissible: true,
    label: 'Создать должность',
  });

  constructor(private positionRepository: PositionAtWorkRepositoryService,
    private alerts: TuiAlertService,
  ) { }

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

  openCreatePositionDialog(): void {
    this.positionDialog({ ...this.positionInfo }).subscribe({
      next: (data) => {
        console.log('Должность создана:',JSON.stringify(data, null, 2));
      },
      error: (error) => 
        this.handleError('Ошибка при создании должности', error),
      
      complete: () => {
          console.info('Dialog closed');
          this.loadPositions(); // Обновите список должностей после создания новой
        }
      });
    }

  private handleError(message: string, error: any): void {
    console.error(message, error);
    this.alerts.open(message, { appearance: 'negative' }).subscribe();
  }
}
