import { Component } from '@angular/core';
import { MapComponent } from '../../components/map/map'; // Import it

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MapComponent], // Add to imports
  template: `
    <div class="dashboard">
      <h1>Live Fleet Tracking</h1>
      <app-map></app-map> </div>
  `,
  styles: [`
    .dashboard { padding: 20px; }
    h1 { margin-bottom: 20px; color: #333; }
  `]
})
export class DashboardComponent {}