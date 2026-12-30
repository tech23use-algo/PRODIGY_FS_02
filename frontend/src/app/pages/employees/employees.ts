import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employees',
  imports: [FormsModule, RouterLink],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class Employees {
  searchText = '';

  employees = [
    {
      employeeId: 'EMP001',
      fullName: 'Rahul Sharma',
      department: 'IT',
      designation: 'Software Developer',
      status: 'Active'
    },
    {
      employeeId: 'EMP002',
      fullName: 'Priya Patel',
      department: 'HR',
      designation: 'HR Executive',
      status: 'Active'
    },
    {
      employeeId: 'EMP003',
      fullName: 'Amit Verma',
      department: 'Finance',
      designation: 'Accountant',
      status: 'Inactive'
    }
  ];

  get filteredEmployees() {
    return this.employees.filter(employee =>
      employee.fullName.toLowerCase().includes(this.searchText.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(this.searchText.toLowerCase()) ||
      employee.department.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}