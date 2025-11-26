import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { AddDriverComponent } from './pages/add-driver/add-driver';

export const routes: Routes = [
  // Redirect empty path '' to 'dashboard'
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  
  // The actual route
  { path: 'dashboard', component: DashboardComponent },
  { path: 'add-driver', component: AddDriverComponent }
];