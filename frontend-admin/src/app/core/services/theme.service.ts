import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Theme {
  id: string;
  name: string;
  settings: {
    templates: string[];
  };
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/v1/templates';
  
  // Using MOCK_TOKEN and hardcoded tenant for prototype
  private getHeaders() {
    return new HttpHeaders({
      'x-tenant-id': '00000000-0000-0000-0000-000000000001',
      'Authorization': 'Bearer MOCK_TOKEN'
    });
  }

  getThemes(): Observable<Theme[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getHeaders() }).pipe(
      map(themes => themes.map(t => {
        if (typeof t.settings === 'string') {
          try {
            t.settings = JSON.parse(t.settings);
          } catch (e) {
            t.settings = {};
          }
        }
        if (!t.settings) t.settings = {};
        if (!t.settings.templates) t.settings.templates = [];
        return t as Theme;
      }))
    );
  }

  deleteTheme(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
