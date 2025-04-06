import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IWorkShift } from '../../../interfaces/work-shift';
import { Subscription } from 'rxjs';
import { WorkShiftRepositoryService } from '../../../repositories/work-shift-repository.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { TuiTable } from '@taiga-ui/addon-table';
import { TuiAccordion } from '@taiga-ui/experimental';
import { MonthlyAttendance } from '../../../interfaces/MonthlyAttendance';

@Component({
  selector: 'app-page-workers-attendance',
  templateUrl: './page-workers-attendance.component.html',
  styleUrls: ['./page-workers-attendance.component.css'],
  imports: [CommonModule, TuiTable, TuiAccordion, DatePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PageWorkersAttendanceComponent implements OnInit, OnDestroy {
  workShifts: IWorkShift[] = [];
  private sub: Subscription | null = null;
  private workerId: number | null = null;

  public totalShifts = 0;
  public attendedShifts = 0;
  public lateShifts = 0;
  public earlyLeaves = 0;
  public monthlyAttendanceArray: MonthlyAttendance[] = [];
  public loading = true;
  public errorMessage: string | null = null;

  constructor(
    private workShiftRepository: WorkShiftRepositoryService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.workerId = +this.route.snapshot.paramMap.get('workerId')!;
    this.loadWorkShifts();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private loadWorkShifts(): void {
    this.loading = true;
    this.errorMessage = null;
    if (this.workerId) {
      this.sub = this.workShiftRepository.getWorkShiftsByWorkersAttendanceId(this.workerId, 1, 10).subscribe({
        next: (response: any) => this.handleWorkShiftsResponse(response.workShifts),
        error: (error) => this.handleError(error)
      });
    } else {
      this.sub = this.workShiftRepository.getAllWorkShifts().subscribe({
        next: (workShifts: IWorkShift[]) => this.handleWorkShiftsResponse(workShifts),
        error: (error) => this.handleError(error)
      });
    }
  }

  private handleWorkShiftsResponse(workShifts: IWorkShift[]): void {
    this.workShifts = workShifts;
    this.calculateAttendanceMetrics();
    this.groupShiftsByMonth();
    console.log('Monthly Attendance Array:', this.monthlyAttendanceArray);
    this.loading = false;
}

  private handleError(error: any): void {
    console.error('Error loading work shifts:', error);
    this.errorMessage = 'Failed to load attendance data. Please try again later.';
    this.loading = false;
  }

  private calculateAttendanceMetrics(): void {
    this.totalShifts = this.workShifts.length;
    this.lateShifts = this.workShifts.filter(shift =>
      shift.startShift && shift.scheduledStartShift && new Date(shift.startShift) > new Date(shift.scheduledStartShift)
    ).length;
    this.earlyLeaves = this.workShifts.filter(shift =>
      shift.endShift && shift.scheduledEndShift && new Date(shift.endShift) < new Date(shift.scheduledEndShift)
    ).length;
    this.attendedShifts = this.workShifts.filter(shift => shift.isCompleted).length;
  }

  private groupShiftsByMonth(): void {
    const monthlyAttendance = this.workShifts.reduce((acc, shift) => {
      const date = new Date(shift.scheduledStartShift);
      const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
      if (!acc[monthYear]) {
        acc[monthYear] = [];
      }
      acc[monthYear].push(shift);
      return acc;
    }, {} as { [key: string]: IWorkShift[] });

    this.monthlyAttendanceArray = Object.keys(monthlyAttendance).map(monthYear => ({
      monthYear,
      shifts: monthlyAttendance[monthYear]
    }));
  }


  get attendancePercentage(): number {
    return this.totalShifts > 0 ? (this.attendedShifts / this.totalShifts) * 100 : 0;
  }

  protected readonly columns = ['scheduledStartShift', 'isCompleted'];
}
