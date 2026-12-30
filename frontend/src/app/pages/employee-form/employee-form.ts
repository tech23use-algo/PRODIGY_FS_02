import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {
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

  onSubmit() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    console.log('Employee Details:', this.employeeForm.value);
  }
}