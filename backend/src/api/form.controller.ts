import { Request, Response } from 'express';
import { Form, FormSubmission } from '../models';

export class FormController {
  
  // Create a new dynamic form
  public static async createForm(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    try {
      const form = await Form.create({ ...req.body, tenantId });
      res.status(201).json(form);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get all forms for tenant
  public static async getForms(req: Request, res: Response): Promise<void> {
    const tenantId = (req as any).tenant.id;
    try {
      const forms = await Form.findAll({ where: { tenantId } });
      res.status(200).json(forms);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Submit data to a form (Public endpoint usually, but needs tenant resolution)
  public static async submitForm(req: Request, res: Response): Promise<void> {
    const { formId } = req.params;
    const ipAddress = req.ip || req.socket.remoteAddress || '';
    
    try {
      const form = await Form.findByPk(formId as string);
      if (!form) {
        res.status(404).json({ error: 'Form not found' });
        return;
      }
      
      const submission = await FormSubmission.create({
        formId,
        data: req.body,
        ipAddress
      });
      
      res.status(201).json({ message: 'Form submitted successfully', id: submission.id });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Admin gets form submissions
  public static async getSubmissions(req: Request, res: Response): Promise<void> {
    const { formId } = req.params;
    try {
      const submissions = await FormSubmission.findAll({ where: { formId } });
      res.status(200).json(submissions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
}
