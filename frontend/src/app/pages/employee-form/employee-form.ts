import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {

  successMessage = '';
  errorMessage = '';
  isLoading = false;

  employeeForm = new FormGroup({
    fullName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
    department: new FormControl('', [Validators.required]),
    designation: new FormControl('', [Validators.required]),
    joiningDate: new FormControl('', [Validators.required]),
    salary: new FormControl('', [Validators.required, Validators.min(1)]),
    status: new FormControl('Active', [Validators.required])
  });

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const employeeData = this.employeeForm.getRawValue();

    this.employeeService.addEmployee(employeeData as any).subscribe({
      next: (response) => {
        this.successMessage = response.message;
        this.isLoading = false;

        setTimeout(() => {
          this.router.navigate(['/employees']);
        }, 1000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Unable to add employee.';
        this.isLoading = false;
      }
    });
  }
}