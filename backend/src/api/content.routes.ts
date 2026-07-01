import { Router } from 'express';
import { ContentController } from './content.controller';
import { authMiddleware } from '../core/middlewares/auth.middleware';
import { tenantMiddleware } from '../core/middlewares/tenant.middleware';

const router = Router();

// Protect all content routes
router.use(authMiddleware);
router.use(tenantMiddleware);

// Content Types
router.post('/types', ContentController.createContentType);
router.get('/types', ContentController.getContentTypes);

// Content Items
router.post('/types/:contentTypeId/items', ContentController.createContentItem);
router.get('/types/:contentTypeId/items', ContentController.getContentItems);

export const ContentRoutes = router;
