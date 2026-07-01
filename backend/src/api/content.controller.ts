import { Request, Response } from 'express';
import { ContentType, ContentItem } from '../models';

export class ContentController {
  
  // Content Type Endpoints
  public static async createContentType(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    try {
      const contentType = await ContentType.create({ ...req.body, tenantId });
      res.status(201).json(contentType);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public static async getContentTypes(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    try {
      const types = await ContentType.findAll({ where: { tenantId } });
      res.status(200).json(types);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Content Item Endpoints
  public static async createContentItem(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    const { contentTypeId } = req.params;
    const authorId = (req as any).user.userId;
    
    try {
      // Validate that contentType exists for this tenant
      const type = await ContentType.findOne({ where: { id: contentTypeId, tenantId } });
      if (!type) {
        res.status(404).json({ error: 'Content Type not found' });
        return;
      }
      
      // Future Enhancement: JSON Schema validation based on `type.schema`
      
      const item = await ContentItem.create({
        tenantId,
        contentTypeId,
        authorId,
        data: req.body.data,
        status: req.body.status || 'draft'
      });
      
      res.status(201).json(item);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public static async getContentItems(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    const { contentTypeId } = req.params;
    
    try {
      const items = await ContentItem.findAll({ where: { tenantId, contentTypeId } });
      res.status(200).json(items);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
