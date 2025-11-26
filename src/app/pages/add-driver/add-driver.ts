import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DriverService } from '../../services/driver';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-driver',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule], // Import ReactiveFormsModule
  templateUrl: './add-driver.html',
  styleUrl: './add-driver.scss'
})
export class AddDriverComponent {
  private fb = inject(FormBuilder);
  private driverService = inject(DriverService);
  private router = inject(Router);

  // Define the form structure
  driverForm = this.fb.group({
    name: ['', Validators.required],
    latitude: [6.9271, [Validators.required]], // Default to Colombo
    longitude: [79.8612, [Validators.required]]
  });

  onSubmit() {
    if (this.driverForm.valid) {
      // Get values from form
      const formValue = this.driverForm.value;
      
      // Send to backend
      this.driverService.addDriver({
        name: formValue.name!,
        latitude: Number(formValue.latitude), // Ensure it's a number
        longitude: Number(formValue.longitude)
      }).subscribe({
        next: () => {
          alert('Driver Added Successfully!');
          this.router.navigate(['/dashboard']); // Go back to map
        },
        error: (err) => {
          alert('Error adding driver');
          console.error(err);
        }
      });
    }
  }
}