import { Router } from 'express';
import { TemplateController } from './template.controller';
import { authMiddleware } from '../core/middlewares/auth.middleware';
import { tenantMiddleware } from '../core/middlewares/tenant.middleware';

const router = Router();

router.use(tenantMiddleware);
router.use(authMiddleware);

// Upload a Theme/Template
router.post('/upload', TemplateController.uploadTemplate);

// Get Active Theme
router.get('/active', TemplateController.getActiveTheme);

// Get All Themes
router.get('/', TemplateController.getAllThemes);

// Delete Theme
router.delete('/:id', TemplateController.deleteTheme);

export const TemplateRoutes = router;
