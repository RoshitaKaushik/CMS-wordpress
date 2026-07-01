import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="dashboard-container">
      <h2>Welcome to the Enterprise CMS</h2>
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Pages</h3>
          <p>24</p>
        </div>
        <div class="stat-card">
          <h3>Total Users</h3>
          <p>12</p>
        </div>
        <div class="stat-card">
          <h3>Media Assets</h3>
          <p>145</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    h2 { margin-bottom: 24px; color: #0f172a; }
    .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .stat-card { background: white; padding: 24px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); border: 1px solid #e2e8f0; }
    .stat-card h3 { font-size: 14px; color: #64748b; margin: 0 0 8px 0; text-transform: uppercase; }
    .stat-card p { font-size: 32px; font-weight: bold; color: #0f172a; margin: 0; }
  `]
})
export class DashboardComponent {}
