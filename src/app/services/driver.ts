import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Driver } from '../models/driver.interface';

@Injectable({
  providedIn: 'root'
})
export class DriverService {
  private http = inject(HttpClient); // Modern injection style
  private apiUrl = 'http://localhost:3000/driver'; // Your NestJS URL

  // Get all drivers
  getDrivers(): Observable<Driver[]> {
    return this.http.get<Driver[]>(this.apiUrl);
  }

  addDriver(data: { name: string; latitude: number; longitude: number }): Observable<Driver> {
    return this.http.post<Driver>(this.apiUrl, data);
  }
}