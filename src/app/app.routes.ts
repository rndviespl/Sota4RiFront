import { Routes } from '@angular/router';
import { NavigationComponent } from './data/components/navigation/navigation.component';
import { PageOfficeComponent } from './data/pages/page-office/page-office.component';
import { PagePositionComponent } from './data/pages/page-position/page-position.component';
import { PageWorkerComponent } from './data/pages/page-worker/page-worker.component';
import { PageWorkShiftComponent } from './data/pages/page-work-shift/page-work-shift.component';
import { PageTypePositionComponent } from './data/pages/page-type-position/page-type-position.component';
import { PageWorkersAttendanceComponent } from './data/pages/page-workers-attendance/page-workers-attendance.component';

export const routes: Routes = [
    {
        path: '',
        component: NavigationComponent,
        title: 'Home page'
    },
    {
        path: 'Office',
        component: PageOfficeComponent,
        title: 'Офисы'
    },
    {
        path: 'PositionAtWork',
        component: PagePositionComponent,
        title: 'Должности'
    },
    {
        path: 'TypePosition',
        component: PageTypePositionComponent,
        title: 'Тип должности'
    },
    {
        path: 'WorkShift',
        component: PageWorkShiftComponent,
        title: 'Смены'
    },
    {
        path: 'WorkShift/:workerId',
        component: PageWorkShiftComponent,
        title: 'Смены работника'
    },
    {
        path: 'Worker',
        component: PageWorkerComponent,
        title: 'Работники'
    },
    {
        path:'WorkerAttendance/:workerId',
        component: PageWorkersAttendanceComponent,
        title:'успеваемость работника'
    }
];
