import { Router } from 'express';
import { FormController } from './form.controller';
import { authMiddleware } from '../core/middlewares/auth.middleware';
import { tenantMiddleware } from '../core/middlewares/tenant.middleware';

const router = Router();

// Public submissions (Needs tenant middleware to know which tenant we are on)
router.post('/:formId/submit', tenantMiddleware, FormController.submitForm);

// Protected Admin Routes
router.use(authMiddleware);
router.use(tenantMiddleware);

router.post('/', FormController.createForm);
router.get('/', FormController.getForms);
router.get('/:formId/submissions', FormController.getSubmissions);

export const FormRoutes = router;
