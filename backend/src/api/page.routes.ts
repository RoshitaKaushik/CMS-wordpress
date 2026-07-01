import { Router } from 'express';
import { PageController } from './page.controller';
import { authMiddleware } from '../core/middlewares/auth.middleware';
import { tenantMiddleware } from '../core/middlewares/tenant.middleware';

const router = Router();

// Ensure all routes know which tenant they are targeting
router.use(tenantMiddleware);

// Public Headless API for Frontends (Next.js, Vue, etc.)
router.get('/public/:slug', PageController.getPageBySlug);

// Admin APIs (Protected)
router.use(authMiddleware);
router.post('/', PageController.createPage);
router.get('/', PageController.getPages);
router.put('/:id', PageController.updatePage);

export const PageRoutes = router;
