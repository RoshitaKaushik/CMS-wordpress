import { Request, Response, NextFunction } from 'express';
import { Tenant } from '../../models';

export const tenantMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const tenantId = req.headers['x-tenant-id'] as string;
  const hostHeader = req.headers.host || '';
  const domain = hostHeader.split(':')[0]; // Strip port number if present
  
  try {
    let tenant;
    if (tenantId) {
      tenant = await Tenant.findByPk(tenantId);
    } else if (domain) {
      tenant = await Tenant.findOne({ where: { domain } });
    }
    
    if (!tenant || !tenant.isActive) {
      res.status(403).json({ error: 'Forbidden: Tenant not found or inactive' });
      return;
    }
    
    (req as any).tenant = tenant;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error while verifying tenant' });
  }
};
