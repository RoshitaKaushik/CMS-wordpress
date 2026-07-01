import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Page {
  id?: string;
  tenantId?: string;
  title: string;
  slug: string;
  status: 'draft' | 'published' | 'archived';
  pageData: any;
  authorId?: string;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PageService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/v1/pages';

  private getHeaders() {
    return new HttpHeaders({
      'x-tenant-id': '00000000-0000-0000-0000-000000000001',
      'Authorization': 'Bearer MOCK_TOKEN'
    });
  }

  getPages(): Observable<Page[]> {
    return this.http.get<Page[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  createPage(page: Partial<Page>): Observable<Page> {
    return this.http.post<Page>(this.apiUrl, page, { headers: this.getHeaders() });
  }

  updatePage(id: string, page: Partial<Page>): Observable<Page> {
    return this.http.put<Page>(`${this.apiUrl}/${id}`, page, { headers: this.getHeaders() });
  }
}
