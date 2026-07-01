import { Request, Response } from 'express';
import { Theme } from '../models';
import multer = require('multer');
import AdmZip = require('adm-zip');
import * as cheerio from 'cheerio';
import * as fs from 'fs';
import * as path from 'path';

// Setup multer for memory storage so we can process the zip before saving
const upload = multer({ storage: multer.memoryStorage() }).single('templateFile');

export class TemplateController {
  
  public static async uploadTemplate(req: Request, res: Response): Promise<void> {
    upload(req, res, async (err) => {
      if (err) {
        res.status(400).json({ error: 'File upload failed.' });
        return;
      }

      const file = req.file;
      if (!file) {
        res.status(400).json({ error: 'No template file provided.' });
        return;
      }

      const tenantId = (req as any).tenant.id;
      const themeName = req.body.themeName || 'Uploaded Theme';

      try {
        let layoutHtml = '';
        let templates: string[] = [];

        if (file.originalname.endsWith('.zip')) {
          const themeId = require('crypto').randomUUID();
          const publicThemesPath = path.join(__dirname, '..', '..', 'public', 'themes', themeId);
          
          if (!fs.existsSync(publicThemesPath)) {
            fs.mkdirSync(publicThemesPath, { recursive: true });
          }

          // Extract Zip File
          const zip = new AdmZip(file.buffer);
          zip.extractAllTo(publicThemesPath, true);

          // Find HTML files recursively
          const findHtmlFiles = (dir: string): string[] => {
            let results: string[] = [];
            const list = fs.readdirSync(dir);
            list.forEach(file => {
              file = path.join(dir, file);
              const stat = fs.statSync(file);
              if (stat && stat.isDirectory()) {
                results = results.concat(findHtmlFiles(file));
              } else if (file.endsWith('.html')) {
                results.push(file);
              }
            });
            return results;
          };

          const htmlFiles = findHtmlFiles(publicThemesPath);

          if (htmlFiles.length === 0) {
            res.status(400).json({ error: 'No HTML files found in the zip archive.' });
            return;
          }

          // Rewrite relative paths in all HTML files
          for (const htmlFile of htmlFiles) {
            const rawHtml = fs.readFileSync(htmlFile, 'utf-8');
            const $ = cheerio.load(rawHtml);

            // Calculate relative directory of the HTML file within the theme
            const relPath = path.relative(publicThemesPath, htmlFile).replace(/\\/g, '/');
            const relDir = path.dirname(relPath).replace(/\\/g, '/');
            const baseDir = relDir === '.' ? '' : `${relDir}/`;
            
            const rewritePath = (p: string) => {
              if (p && !p.startsWith('http') && !p.startsWith('data:') && !p.startsWith('#') && !p.startsWith('/')) {
                return `http://localhost:3000/public/themes/${themeId}/${baseDir}${p}`;
              }
              return p;
            };

            $('[href]').each((_, el) => {
              $(el).attr('href', rewritePath($(el).attr('href') as string));
            });

            $('[src]').each((_, el) => {
              $(el).attr('src', rewritePath($(el).attr('src') as string));
            });
            
            // Rewrite inline styles that use background images
            $('[style]').each((_, el) => {
              let style = $(el).attr('style') as string;
              if (style.includes('url(')) {
                style = style.replace(/url\(['"]?([^'"\)]+)['"]?\)/g, (match, p1) => {
                  return `url('${rewritePath(p1)}')`;
                });
                $(el).attr('style', style);
              }
            });
            
            // Rewrite <style> blocks
            $('style').each((_, el) => {
              let css = $(el).html() as string;
              if (css && css.includes('url(')) {
                css = css.replace(/url\(['"]?([^'"\)]+)['"]?\)/g, (match, p1) => {
                  return `url('${rewritePath(p1)}')`;
                });
                $(el).html(css);
              }
            });

            fs.writeFileSync(htmlFile, $.html());
            
            // Store the relative path to the template in the database
            templates.push(relPath);
          }
          
          // Save the new theme (No longer deactivating old themes)
          const theme = await Theme.create({
            id: themeId,
            tenantId,
            name: themeName,
            layoutHtml: '', // No longer used
            settings: { templates },
            isDefault: true // Just keeping this for backward compatibility if needed
          });

          res.status(201).json({ message: 'Theme uploaded and extracted successfully.', theme });
          return;
        } else {
          res.status(400).json({ error: 'Only .zip files are supported for full themes.' });
          return;
        }
      } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error processing template.' });
      }
    });
  }

  // Admin gets ALL uploaded themes
  public static async getAllThemes(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    try {
      const themes = await Theme.findAll({ 
        where: { tenantId },
        order: [['createdAt', 'DESC']]
      });
      res.status(200).json(themes);
    } catch (error: any) {
      res.status(500).json({ error: 'Internal Server Error fetching themes.' });
    }
  }

  // Admin gets the active theme (keeping for backwards compatibility if any frontend still uses it)
  public static async getActiveTheme(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    try {
      const theme = await Theme.findOne({ where: { tenantId, isDefault: true } });
      if (!theme) {
        res.status(404).json({ error: 'No active theme found.' });
        return;
      }
      res.status(200).json(theme);
    } catch (error: any) {
      res.status(500).json({ error: 'Internal Server Error fetching active theme.' });
    }
  }

  // Admin deletes a theme
  public static async deleteTheme(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    const { id } = req.params;

    try {
      const theme = await Theme.findOne({ where: { id, tenantId } });
      if (!theme) {
        res.status(404).json({ error: 'Theme not found.' });
        return;
      }

      // 1. Delete from database
      await theme.destroy();

      // 2. Delete static files from disk
      const publicThemesPath = path.join(__dirname, '..', '..', 'public', 'themes', id as string);
      if (fs.existsSync(publicThemesPath)) {
        fs.rmSync(publicThemesPath, { recursive: true, force: true });
      }

      res.status(200).json({ message: 'Theme deleted successfully.' });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error deleting theme.' });
    }
  }
}
