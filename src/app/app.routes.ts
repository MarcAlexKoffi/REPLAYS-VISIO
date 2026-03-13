import { Routes } from '@angular/router';
import { StudentView } from './student-view/student-view';
import { StudentHome } from './student-home/student-home';
import { Login } from './login/login';
import { Admin } from './admin/admin';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: 'student-view',
    component: StudentView,
    children: [
      { path: 'home', component: StudentHome },
      { path: 'admin', component: Admin },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
