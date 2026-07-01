import { Component, inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { PageService, Page } from '../../core/services/page.service';
import { ThemeService, Theme } from '../../core/services/theme.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-page-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h2>Pages & Templates</h2>
        <div class="actions" *ngIf="activeTab === 'pages'">
          <button class="btn-primary" (click)="createNewPage()">Add New Page</button>
        </div>
        <div class="actions" *ngIf="activeTab === 'templates'">
          <button class="btn-primary" (click)="triggerUpload()">Upload New Template (.zip)</button>
          <input type="file" #fileInput (change)="onFileSelected($event)" accept=".zip" style="display: none">
        </div>
      </div>

      <div class="tabs">
        <button [class.active]="activeTab === 'pages'" (click)="activeTab = 'pages'">Pages</button>
        <button [class.active]="activeTab === 'templates'" (click)="activeTab = 'templates'">Templates</button>
      </div>

      <!-- PAGES TAB -->
      <div class="table-card" *ngIf="activeTab === 'pages'">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let page of pages">
              <td><strong>{{ page.title || 'Untitled' }}</strong></td>
              <td>/{{ page.slug }}</td>
              <td>
                <span class="status-badge" [ngClass]="page.status">{{ page.status }}</span>
              </td>
              <td>
                <button class="btn-link" [routerLink]="['/pages', page.id, 'edit']">Edit</button>
              </td>
            </tr>
            <tr *ngIf="pages.length === 0">
              <td colspan="4" class="empty-state">No pages found. Click "Add New Page" to create one.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- TEMPLATES TAB -->
      <div class="table-card" *ngIf="activeTab === 'templates'">
        <table>
          <thead>
            <tr>
              <th>Template Name</th>
              <th>Available HTML Files</th>
              <th>Uploaded Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let theme of themes">
              <td><strong>{{ theme.name }}</strong></td>
              <td>{{ theme.settings.templates.length || 0 }} layouts</td>
              <td>{{ theme.createdAt | date:'mediumDate' }}</td>
              <td>
                <button class="btn-link btn-danger" (click)="deleteTheme(theme.id)">Delete</button>
              </td>
            </tr>
            <tr *ngIf="themes.length === 0">
              <td colspan="4" class="empty-state">No templates found. Click "Upload New Template" to add a theme folder.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 30px; font-family: 'Inter', sans-serif; max-width: 1000px; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    h2 { margin: 0; color: #0f172a; font-size: 24px; }
    .btn-primary { background: #0284c7; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 14px; }
    .btn-primary:hover { background: #0369a1; }
    
    .tabs { display: flex; gap: 10px; margin-bottom: 20px; border-bottom: 1px solid #e2e8f0; }
    .tabs button { background: none; border: none; padding: 10px 20px; font-size: 15px; font-weight: 500; color: #64748b; cursor: pointer; border-bottom: 2px solid transparent; }
    .tabs button.active { color: #0284c7; border-bottom: 2px solid #0284c7; }
    .tabs button:hover:not(.active) { color: #1e293b; }

    .table-card { background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); overflow: hidden; border: 1px solid #e2e8f0; }
    table { width: 100%; border-collapse: collapse; text-align: left; }
    th, td { padding: 16px; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; color: #475569; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; }
    td { color: #1e293b; font-size: 15px; }
    
    .status-badge { padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: 600; text-transform: capitalize; }
    .status-badge.published { background: #dcfce7; color: #166534; }
    .status-badge.draft { background: #f1f5f9; color: #475569; }
    
    .btn-link { background: none; border: none; color: #0284c7; font-weight: 500; cursor: pointer; font-size: 14px; padding: 0; }
    .btn-link:hover { text-decoration: underline; }
    .btn-danger { color: #ef4444; }
    .btn-danger:hover { color: #b91c1c; }
    
    .empty-state { text-align: center; color: #64748b; padding: 30px; font-style: italic; }
  `]
})
export class PageListComponent implements OnInit {
  pages: Page[] = [];
  themes: Theme[] = [];
  activeTab: 'pages' | 'templates' = 'pages';
  
  @ViewChild('fileInput') fileInput!: ElementRef;

  private pageService = inject(PageService);
  private themeService = inject(ThemeService);
  private router = inject(Router);
  private http = inject(HttpClient);

  ngOnInit() {
    this.loadPages();
    this.loadThemes();
  }

  loadPages() {
    this.pageService.getPages().subscribe(res => {
      this.pages = res;
    });
  }

  loadThemes() {
    this.themeService.getThemes().subscribe(res => {
      this.themes = res;
    });
  }

  createNewPage() {
    const newPage: Partial<Page> = {
      title: '',
      slug: `new-page-${Date.now()}`,
      status: 'draft',
      pageData: { content: '' }
    };

    this.pageService.createPage(newPage).subscribe(res => {
      this.router.navigate(['/pages', res.id, 'edit']);
    });
  }

  triggerUpload() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('templateFile', file);
      formData.append('themeName', file.name.replace('.zip', ''));
      
      const headers = new HttpHeaders({
        'x-tenant-id': '00000000-0000-0000-0000-000000000001',
        'Authorization': 'Bearer MOCK_TOKEN'
      });

      this.http.post('http://localhost:3000/api/v1/templates/upload', formData, { headers }).subscribe({
        next: () => {
          alert('Template uploaded successfully!');
          this.loadThemes();
        },
        error: (err) => {
          alert('Upload failed: ' + (err.error?.error || 'Unknown error'));
        }
      });
    }
  }

  deleteTheme(id: string) {
    if (confirm('Are you sure you want to delete this template? Any published pages using this template will lose their CSS/Images.')) {
      this.themeService.deleteTheme(id).subscribe(() => {
        this.loadThemes();
      });
    }
  }
}
