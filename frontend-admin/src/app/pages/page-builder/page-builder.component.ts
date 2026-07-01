import { Component, inject, OnInit, AfterViewInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PageService, Page } from '../../core/services/page.service';
import { ThemeService, Theme } from '../../core/services/theme.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import grapesjs from 'grapesjs';
import webpagePlugin from 'grapesjs-preset-webpage';

interface TemplateOption {
  themeId: string;
  themeName: string;
  path: string;
}

@Component({
  selector: 'app-page-builder',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="editor-container" *ngIf="pageForm">
      <div class="header">
        <div class="page-meta">
          <form [formGroup]="pageForm" class="meta-form">
            <input type="text" formControlName="title" class="title-input" placeholder="Page Title">
            <span class="url-prefix">/</span>
            <input type="text" formControlName="slug" class="slug-input" placeholder="slug">
            <select formControlName="status" class="status-select">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </form>
        </div>
        <button class="btn-save" (click)="savePage()">Publish Live</button>
      </div>
      
      <!-- Template Selection Screen -->
      <div class="template-selector" *ngIf="selectingTemplate">
        <div class="selector-modal">
          <h3>Select a Starting Template</h3>
          <p>Choose an HTML template from your uploaded themes to start building your page.</p>
          <div class="template-list">
            <button class="btn-template" *ngFor="let t of availableTemplates" (click)="loadTemplate(t.themeId, t.path)">
              <span class="theme-name">{{ t.themeName }}</span>
              <span class="template-path">{{ t.path }}</span>
            </button>
            <div *ngIf="availableTemplates.length === 0" style="color: white; margin-top: 20px;">
              No templates available. Please go back to Pages & Templates and upload a theme (.zip) first.
            </div>
          </div>
        </div>
      </div>

      <!-- GrapesJS Visual Editor Container -->
      <div class="gjs-wrapper" [class.hidden]="selectingTemplate">
        <div #gjsContainer id="gjs"></div>
      </div>
    </div>
  `,
  styles: [`
    .editor-container { display: flex; flex-direction: column; height: 100vh; font-family: 'Inter', sans-serif; background: #1e293b; }
    .header { display: flex; justify-content: space-between; align-items: center; padding: 10px 24px; background: #0f172a; border-bottom: 1px solid #334155; }
    
    .meta-form { display: flex; align-items: center; gap: 10px; }
    .title-input { font-size: 18px; font-weight: 600; padding: 8px 12px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: white; }
    .slug-input { font-size: 14px; padding: 8px 12px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: white; width: 150px; }
    .url-prefix { color: #94a3b8; font-size: 18px; font-weight: bold; }
    .status-select { font-size: 14px; padding: 8px 12px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: white; cursor: pointer; }
    
    .btn-save { background: #0ea5e9; color: white; border: none; padding: 10px 24px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 14px; transition: 0.2s; }
    .btn-save:hover { background: #0284c7; }
    
    .gjs-wrapper { flex: 1; overflow: hidden; position: relative; }
    #gjs { height: 100%; width: 100%; border: none; }
    .hidden { display: none !important; }
    
    .template-selector { flex: 1; display: flex; align-items: center; justify-content: center; background: #0f172a; }
    .selector-modal { background: #1e293b; padding: 40px; border-radius: 12px; border: 1px solid #334155; text-align: center; max-width: 600px; max-height: 80vh; overflow-y: auto; }
    .selector-modal h3 { color: white; margin-top: 0; font-size: 24px; }
    .selector-modal p { color: #cbd5e1; margin-bottom: 30px; }
    .template-list { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
    .btn-template { background: #334155; color: white; border: 1px solid #475569; padding: 15px; border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; align-items: flex-start; transition: 0.2s; }
    .btn-template:hover { background: #475569; border-color: #0ea5e9; }
    .theme-name { font-size: 12px; color: #94a3b8; margin-bottom: 5px; text-transform: uppercase; font-weight: 600; }
    .template-path { font-size: 16px; font-weight: 500; }
  `]
})
export class PageBuilderComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('gjsContainer', { static: false }) gjsContainer!: ElementRef;
  
  pageForm!: FormGroup;
  pageId!: string;
  editor: any;
  
  selectingTemplate = false;
  availableTemplates: TemplateOption[] = [];
  
  private fb = inject(FormBuilder);
  private pageService = inject(PageService);
  private themeService = inject(ThemeService);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  ngOnInit() {
    this.pageId = this.route.snapshot.paramMap.get('id')!;
    this.initForm();
  }

  ngAfterViewInit() {
    this.loadPageData();
  }

  ngOnDestroy() {
    if (this.editor) {
      this.editor.destroy();
    }
  }

  initForm() {
    this.pageForm = this.fb.group({
      title: ['', Validators.required],
      slug: ['', Validators.required],
      status: ['draft']
    });
  }

  loadPageData() {
    this.pageService.getPages().subscribe(pages => {
      const page = pages.find(p => p.id === this.pageId);
      if (page) {
        this.pageForm.patchValue({
          title: page.title,
          slug: page.slug,
          status: page.status
        });

        if (page.pageData?.html) {
          this.initEditor(page.pageData.html, page.pageData.css);
        } else {
          this.fetchAllThemesAndInit();
        }
      }
    });
  }

  fetchAllThemesAndInit() {
    this.themeService.getThemes().subscribe({
      next: (themes) => {
        const templates: TemplateOption[] = [];
        themes.forEach(theme => {
          if (theme.settings?.templates) {
            theme.settings.templates.forEach(tpl => {
              templates.push({
                themeId: theme.id,
                themeName: theme.name,
                path: tpl
              });
            });
          }
        });

        if (templates.length > 0) {
          this.availableTemplates = templates;
          this.selectingTemplate = true;
        } else {
          this.selectingTemplate = true; // Still show selector so they can see empty state message
        }
      },
      error: () => {
        this.initEditor('<h1>Start building your website!</h1>', '');
      }
    });
  }

  loadTemplate(themeId: string, templatePath: string) {
    this.selectingTemplate = false;
    
    // Fetch the actual HTML file from the static server!
    const url = `http://localhost:3000/public/themes/${themeId}/${templatePath}`;
    
    this.http.get(url, { responseType: 'text' }).subscribe({
      next: (html) => {
        this.initEditor(html, '');
      },
      error: (err) => {
        console.error('Failed to load template:', err);
        this.initEditor('<h1>Failed to load template</h1>', '');
      }
    });
  }

  initEditor(html: string, css: string) {
    this.editor = grapesjs.init({
      container: this.gjsContainer.nativeElement,
      fromElement: false,
      height: '100%',
      width: '100%',
      storageManager: false, // We will manually extract data on save
      plugins: [webpagePlugin],
      pluginsOpts: {
        [webpagePlugin as any]: {}
      },
      components: html,
      style: css
    });
  }

  savePage() {
    if (this.pageForm.invalid || !this.editor) return;

    const formValue = this.pageForm.value;
    
    // Extract the final HTML and CSS from GrapesJS!
    const finalHtml = this.editor.getHtml();
    const finalCss = this.editor.getCss();

    const updatePayload: Partial<Page> = {
      title: formValue.title,
      slug: formValue.slug,
      status: formValue.status,
      pageData: { html: finalHtml, css: finalCss }
    };

    this.pageService.updatePage(this.pageId, updatePayload).subscribe(() => {
      alert('Visual Page saved and published successfully!');
    });
  }
}
