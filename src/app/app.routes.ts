import { Routes } from '@angular/router';
import { NavigationComponent } from './data/components/navigation/navigation.component';
import { PageOfficeComponent } from './data/pages/page-office/page-office.component';

export const routes: Routes = [
    {
        path:'',
        component: NavigationComponent,
        title: 'Home page'
    },
    {
        path: 'Office',
        component: PageOfficeComponent,
        title: 'Офисы'
    }
];
