import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeeService, Employee } from '../../services/employee';

@Component({
  selector: 'app-employees',
  imports: [FormsModule, RouterLink],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class Employees implements OnInit {

  searchText = '';
  employees: Employee[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit() {
    this.employeeService.getEmployees().subscribe({
      next: (response) => {
        this.employees = response.employees;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching employees:', error);
        this.errorMessage = 'Unable to load employees.';
        this.isLoading = false;
      }
    });
  }

  get filteredEmployees() {
    return this.employees.filter(employee =>
      employee.fullName.toLowerCase().includes(this.searchText.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(this.searchText.toLowerCase()) ||
      employee.department.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}