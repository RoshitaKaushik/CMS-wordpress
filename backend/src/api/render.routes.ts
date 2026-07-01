import { Router } from 'express';
import { RenderController } from './render.controller';
import { tenantMiddleware } from '../core/middlewares/tenant.middleware';

const router = Router();

// 1. Resolve which tenant/website this is
router.use(tenantMiddleware);

// 2. Catch all GET requests and route them to the Handlebars rendering engine
router.get(/.*/, (req, res, next) => {
  RenderController.renderPage(req, res).catch(next);
});

export { router as RenderRoutes };
