import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Employees } from './pages/employees/employees';
import { EmployeeForm } from './pages/employee-form/employee-form';

export const routes: Routes = [
    { path: 'login', component: Login},
    { path: 'dashboard', component: Dashboard},
    { path: 'employees', component: Employees},
    { path: 'employee-form', component: EmployeeForm},
    { path: '', redirectTo: 'login', pathMatch: 'full'},
    { path: 'employee-form/:id', component: EmployeeForm }
];
