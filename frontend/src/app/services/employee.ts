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

    getEmployeeById(id: string): Observable<{ employee: Employee }> {
        return this.http.get<{ employee: Employee }>(
            `${this.apiUrl}/${id}`
        );
    }

    addEmployee(employee: Omit<Employee, '_id' | 'employeeId'>): Observable<{ message: string; employee: Employee }> {
        return this.http.post<{ message: string; employee: Employee }>(
            this.apiUrl,
            employee
        );
    }

    deleteEmployee(id: string): Observable<{ message: string }> {
        return this.http.delete<{ message: string }>(
            `${this.apiUrl}/${id}`
        );
    }

    updateEmployee(
        id: string,
        employee: Partial<Omit<Employee, '_id' | 'employeeId'>>
    ): Observable<{ message: string; employee: Employee }> {
        return this.http.put<{ message: string; employee: Employee }>(
            `${this.apiUrl}/${id}`,
            employee
        );
    }
}