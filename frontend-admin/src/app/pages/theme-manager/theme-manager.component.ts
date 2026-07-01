import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-theme-manager',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="theme-container">
      <h2>Theme Manager</h2>
      <p>Upload a .zip or .html template to power your website.</p>
      
      <div class="upload-box">
        <input type="file" (change)="onFileSelected($event)" accept=".html,.zip">
        <button class="btn-upload" [disabled]="!selectedFile || isUploading" (click)="uploadTheme()">
          {{ isUploading ? 'Uploading...' : 'Upload Theme' }}
        </button>
      </div>
      
      <div class="status" *ngIf="statusMessage" [class.error]="isError">{{ statusMessage }}</div>
    </div>
  `,
  styles: [`
    .theme-container { padding: 30px; font-family: 'Inter', sans-serif; }
    h2 { color: #0f172a; margin-top: 0; }
    .upload-box { margin-top: 20px; padding: 30px; border: 2px dashed #cbd5e1; border-radius: 8px; text-align: center; background: white; }
    input[type="file"] { margin-bottom: 20px; }
    .btn-upload { background: #0284c7; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600; }
    .btn-upload:disabled { background: #94a3b8; cursor: not-allowed; }
    .status { margin-top: 20px; padding: 15px; background: #e0f2fe; color: #0369a1; border-radius: 6px; }
    .status.error { background: #fef2f2; color: #b91c1c; }
  `]
})
export class ThemeManagerComponent {
  selectedFile: File | null = null;
  statusMessage = '';
  isUploading = false;
  isError = false;
  
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.statusMessage = '';
      this.isError = false;
    }
  }

  uploadTheme() {
    if (!this.selectedFile) return;
    
    this.isUploading = true;
    this.statusMessage = 'Uploading and processing theme...';
    this.isError = false;
    
    const formData = new FormData();
    formData.append('templateFile', this.selectedFile);
    formData.append('themeName', this.selectedFile.name);
    
    // In a full app, the auth token and tenant id would be attached by an HttpInterceptor.
    // We are mocking them for the demo endpoint.
    const headers = new HttpHeaders({
      'x-tenant-id': '00000000-0000-0000-0000-000000000001', 
      'Authorization': 'Bearer MOCK_TOKEN'
    });

    this.http.post('http://localhost:3000/api/v1/templates/upload', formData, { headers })
      .subscribe({
        next: (response: any) => {
          this.isUploading = false;
          this.statusMessage = 'Theme uploaded and set as default successfully! CSS and JS assets were extracted.';
          this.selectedFile = null;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.isUploading = false;
          this.isError = true;
          this.statusMessage = err.error?.error || 'Failed to upload theme. Check console for details.';
          console.error(err);
          this.cdr.detectChanges();
        }
      });
  }
}
