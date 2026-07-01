import { Request, Response } from 'express';
import { Theme, Page } from '../models';
import Handlebars = require('handlebars');

export class RenderController {
  
  public static async renderPage(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant?.id || '00000000-0000-0000-0000-000000000001';
    const path = req.path; // e.g. '/', '/about'

    try {
      // 1. Get the active theme for this tenant
      const theme = await Theme.findOne({ 
        where: { tenantId, isDefault: true } 
      });

      if (!theme) {
        res.status(404).send('<h1>No theme activated for this website.</h1>');
        return;
      }

      // 2. Get the page data for this URL
      // If path is '/', we might look for a page with slug 'home' or '/'
      const slug = path === '/' ? 'home' : path.replace(/^\//, '');
      const page = await Page.findOne({
        where: { tenantId, slug }
      });

      // 3. If the page was built with the Visual Builder, serve its exact HTML/CSS directly!
      if (page && page.pageData?.html) {
        let finalHtml = page.pageData.html as string;
        if (page.pageData.css) {
          finalHtml = finalHtml.replace('</head>', `<style>${page.pageData.css}</style></head>`);
        }
        res.status(200).send(finalHtml);
        return;
      }

      // 4. Otherwise, fallback to compiling the raw HTML template with Handlebars
      const template = Handlebars.compile(theme.layoutHtml);

      // 4. Inject the dynamic page data (Fallback data if page doesn't exist yet)
      const html = template({
        page: page ? {
          title: page.title,
          content: page.pageData
        } : {
          title: 'Welcome to Akal CMS',
          content: 'This page has not been created yet in the database, but the template is working!'
        }
      });

      // 5. Send the finished website to the browser!
      res.status(200).send(html);

    } catch (error) {
      console.error('Rendering Error:', error);
      res.status(500).send('<h1>Internal Server Error while rendering the page.</h1>');
    }
  }
}
