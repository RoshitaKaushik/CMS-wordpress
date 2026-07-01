import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="cms-layout">
      <aside class="cms-sidebar">
        <div class="logo">Akal CMS</div>
        <nav>
          <ul>
            <li><a href="/dashboard">Dashboard</a></li>
            <li><a href="/pages">Pages</a></li>
            <li><a href="/content">Content Types</a></li>
            <li><a href="/media">Media Library</a></li>
            <li><a href="/settings">Settings</a></li>
          </ul>
        </nav>
      </aside>
      <main class="cms-main-content">
        <header class="cms-header">
          <div class="header-title">Admin Panel</div>
          <div class="user-profile">Admin</div>
        </header>
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .cms-layout { display: flex; height: 100vh; background-color: #f4f6f8; font-family: 'Inter', sans-serif; }
    .cms-sidebar { width: 250px; background-color: #1e293b; color: white; padding: 20px; }
    .cms-sidebar .logo { font-size: 24px; font-weight: bold; margin-bottom: 30px; color: #38bdf8; }
    .cms-sidebar nav ul { list-style: none; padding: 0; }
    .cms-sidebar nav ul li { margin-bottom: 15px; }
    .cms-sidebar nav ul li a { color: #cbd5e1; text-decoration: none; font-size: 16px; transition: color 0.2s; }
    .cms-sidebar nav ul li a:hover { color: white; }
    .cms-main-content { flex: 1; display: flex; flex-direction: column; }
    .cms-header { height: 64px; background: white; border-bottom: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; padding: 0 24px; }
    .header-title { font-size: 20px; font-weight: 600; color: #334155; }
    .content-area { padding: 24px; flex: 1; overflow-y: auto; }
  `]
})
export class MainLayoutComponent {}
