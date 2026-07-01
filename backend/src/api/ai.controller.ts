import { Request, Response } from 'express';
import { AIService } from '../services/ai.service';

const aiService = new AIService();

export class AIController {
  public static async parseLayout(req: Request, res: Response): Promise<void> {
    const { imageBase64 } = req.body;
    
    if (!imageBase64) {
      res.status(400).json({ error: 'imageBase64 is required' });
      return;
    }
    
    try {
      const components = await aiService.parseLayout(imageBase64);
      res.status(200).json({ components });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
