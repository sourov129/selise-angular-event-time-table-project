import { Routes } from '@angular/router';
import { Timetable } from './pages/timetable/timetable/timetable';

export const routes: Routes = [
    {
    path: 'time-table',
    component: Timetable,
  },

  {
    path: '',
    redirectTo: 'time-table',
    pathMatch: 'full',
  },
];
