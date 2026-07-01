import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-media-library',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="media-container">
      <div class="media-header">
        <h2>Media Library</h2>
        <button class="btn-primary" (click)="triggerUpload()">Upload File</button>
        <input type="file" id="fileInput" hidden (change)="onFileSelected($event)" />
      </div>

      <div class="media-grid">
        <!-- Mock Media Items -->
        <div class="media-item" *ngFor="let item of mediaItems">
          <div class="media-preview">
            <img *ngIf="item.type === 'image'" [src]="item.url" alt="media" />
            <div *ngIf="item.type !== 'image'" class="file-icon">📄</div>
          </div>
          <div class="media-info">
            <p class="filename" [title]="item.name">{{item.name}}</p>
            <p class="filesize">{{item.size}}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .media-container { padding: 0; }
    .media-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    h2 { margin: 0; color: #0f172a; }
    .btn-primary { background: #0284c7; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600; }
    .btn-primary:hover { background: #0369a1; }
    
    .media-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
    .media-item { border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; background: white; transition: box-shadow 0.2s; }
    .media-item:hover { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
    
    .media-preview { height: 150px; background: #f1f5f9; display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .media-preview img { width: 100%; height: 100%; object-fit: cover; }
    .file-icon { font-size: 48px; }
    
    .media-info { padding: 12px; }
    .filename { margin: 0 0 4px 0; font-size: 14px; font-weight: 500; color: #334155; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .filesize { margin: 0; font-size: 12px; color: #64748b; }
  `]
})
export class MediaLibraryComponent {
  mediaItems = [
    { id: 1, name: 'hero-banner.jpg', type: 'image', size: '2.4 MB', url: 'https://via.placeholder.com/300x200?text=Hero' },
    { id: 2, name: 'logo.png', type: 'image', size: '45 KB', url: 'https://via.placeholder.com/150x150?text=Logo' },
    { id: 3, name: 'company-profile.pdf', type: 'document', size: '1.2 MB', url: '' },
    { id: 4, name: 'team-photo.jpg', type: 'image', size: '3.1 MB', url: 'https://via.placeholder.com/300x200?text=Team' },
  ];

  triggerUpload() {
    document.getElementById('fileInput')?.click();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      console.log('Selected file for upload:', file.name);
      // Here we would call the MediaService to upload to /api/v1/media/upload
    }
  }
}
