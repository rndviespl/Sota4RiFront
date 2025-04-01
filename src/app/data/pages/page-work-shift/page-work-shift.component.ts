import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { Subscription } from 'rxjs';
import { WorkShiftRepositoryService } from '../../../repositories/work-shift-repository.service';
import { IWorkShift } from '../../../interfaces/work-shift';
import { CommonModule } from '@angular/common';
import { CardWorkShiftComponent } from '../../components/card-work-shift/card-work-shift.component';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { NavigationComponent } from '../../components/navigation/navigation.component';
import { HeaderComponent } from '../../components/header/header.component';
import { tuiDialog } from '@taiga-ui/core';
import { WorkShiftDialogComponent } from '../../components/work-shift-dialog/work-shift-dialog.component';

@Component({
  selector: 'app-page-work-shift',
  imports: [
    CommonModule,
    CardWorkShiftComponent,
    RouterModule,
    NavigationComponent,
    HeaderComponent
  ],
  templateUrl: './page-work-shift.component.html',
  styleUrls: ['./page-work-shift.component.css']
})
export class PageWorkShiftComponent implements OnInit, OnDestroy {
  @Input() workShiftInfo!: IWorkShift;
  workShifts: IWorkShift[] = [];
  private sub: Subscription | null = null;
  public isSidebarCollapsed = false;
  private workerId: number | null = null;

  constructor(
    private workShiftRepository: WorkShiftRepositoryService,
    private route: ActivatedRoute // добавляем ActivatedRoute
  ) { }
  private readonly workShiftDialog = tuiDialog(WorkShiftDialogComponent, {
    dismissible: true,
    label: 'Создать рабочую смену',
  });

  ngOnInit(): void {
    this.workerId = +this.route.snapshot.paramMap.get('workerId')!;
    this.loadWorkShifts();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private loadWorkShifts(): void {
    if (this.workerId) {
      this.sub = this.workShiftRepository.getWorkShiftsByWorkerId(this.workerId, 1, 10).subscribe({
        next: (response: any) => {
          this.workShifts = response.workShifts;
        },
        error: (error) => {
          console.error('Error loading work shifts:', error);
        }
      });
    } else {
      this.sub = this.workShiftRepository.getAllWorkShifts().subscribe({
        next: (workShifts: IWorkShift[]) => {
          this.workShifts = workShifts;
        },
        error: (error) => {
          console.error('Error loading work shifts:', error);
        }
      });
    }
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  openCreateWorkShiftDialog(): void {
    this.workShiftDialog({ ...this.workShiftInfo }).subscribe({
      next: (data) => {
        console.log('Creating work shift with data:', JSON.stringify(data, null, 2));

      },
      complete: () => {
        console.info('Work shift dialog closed');
        this.loadWorkShifts(); // Reload work shifts after creation  
      }
    });
  }
}
