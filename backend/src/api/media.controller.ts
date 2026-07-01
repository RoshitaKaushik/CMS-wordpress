import { Request, Response } from 'express';
import { MediaService } from '../services/media.service';
import { Media } from '../models';

const mediaService = new MediaService();

export class MediaController {
  
  public static async upload(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    const folder = req.body.folder || '/';
    
    if (!req.file) {
      res.status(400).json({ error: 'No file provided' });
      return;
    }
    
    try {
      const media = await mediaService.uploadFile(req.file, tenantId, folder);
      res.status(201).json(media);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  public static async listMedia(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    const folder = req.query.folder as string || '/';
    
    try {
      const files = await Media.findAll({ where: { tenantId, folder } });
      res.status(200).json(files);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
