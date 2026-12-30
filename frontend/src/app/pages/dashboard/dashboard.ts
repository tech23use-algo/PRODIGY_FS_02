import { Component } from '@angular/core';
import { Sidebar } from '../../shared/sidebar/sidebar';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  employees = [
    { id: 'EMP001', name: 'Rahul Sharma', department: 'IT', designation: 'Developer', status: 'Active' },
    { id: 'EMP002', name: 'Priya Patel', department: 'HR', designation: 'HR Executive', status: 'Active' },
    { id: 'EMP003', name: 'Amit Verma', department: 'Finance', designation: 'Accountant', status: 'Inactive' },
    { id: 'EMP004', name: 'Sneha Joshi', department: 'Marketing', designation: 'Marketing Executive', status: 'Active' }
  ];
}
