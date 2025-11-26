import { Component, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // Import this check
import { DriverService } from '../../services/driver';
import { Driver } from '../../models/driver.interface';

@Component({
  selector: 'app-map',
  standalone: true,
  templateUrl: './map.html',
  styleUrl: './map.scss'
})
export class MapComponent implements AfterViewInit {
  private platformId = inject(PLATFORM_ID); // Identifies if we are on Server or Browser
  private driverService = inject(DriverService);
  private map: any; // Type is 'any' because we load Leaflet dynamically

  ngAfterViewInit(): void {
    // CRITICAL CHECK: Only run this code if we are in the Browser
    if (isPlatformBrowser(this.platformId)) {
      this.initMap();
    }
  }

  private async initMap(): Promise<void> {
    // DYNAMIC IMPORT: This loads Leaflet only when needed (client-side)
    // This prevents the "window is not defined" error
    const L = await import('leaflet');

    // Fix for missing marker icons (Leaflet bug in Angular)
    const iconRetinaUrl = 'assets/marker-icon-2x.png';
    const iconUrl = 'assets/marker-icon.png';
    const shadowUrl = 'assets/marker-shadow.png';
    const iconDefault = L.icon({
      iconRetinaUrl,
      iconUrl,
      shadowUrl,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      tooltipAnchor: [16, -28],
      shadowSize: [41, 41]
    });
    L.Marker.prototype.options.icon = iconDefault;

    // 1. Initialize Map
    this.map = L.map('map').setView([7.8731, 80.7718], 7);

    // 2. Add Tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    // 3. Load Drivers
    this.loadDrivers(L);
  }

  private loadDrivers(L: any) {
    this.driverService.getDrivers().subscribe((drivers: Driver[]) => {
      console.log('Drivers loaded:', drivers);
      
      drivers.forEach(driver => {
        const lon = driver.location.coordinates[0];
        const lat = driver.location.coordinates[1];

        // Use the 'L' passed into this function
        L.marker([lat, lon])
          .addTo(this.map)
          .bindPopup(`<b>${driver.name}</b><br>Status: ${driver.isAvailable ? 'Available' : 'Busy'}`);
      });
    });
  }
}