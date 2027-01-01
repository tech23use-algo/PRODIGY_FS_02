import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employee {
    _id: string;
    employeeId: string;
    fullName: string;
    email: string;
    phone: string;
    department: string;
    designation: string;
    joiningDate: string;
    salary: number;
    status: string;
}

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {

    private apiUrl = 'http://localhost:5000/api/employees';

    constructor(private http: HttpClient) { }

    getEmployees(): Observable<{ count: number; employees: Employee[] }> {
        return this.http.get<{ count: number; employees: Employee[] }>(this.apiUrl);
    }

    addEmployee(employee: Omit<Employee, '_id' | 'employeeId'>): Observable<{ message: string; employee: Employee }> {
        return this.http.post<{ message: string; employee: Employee }>(
            this.apiUrl,
            employee
        );
    }
}