import { Router } from 'express';
import { AIController } from './ai.controller';
import { authMiddleware } from '../core/middlewares/auth.middleware';

const router = Router();

// Protect AI endpoints
router.use(authMiddleware);

// Endpoint to parse Figma/Screenshot layout using Vision API
router.post('/parse-layout', AIController.parseLayout);

export const AIRoutes = router;
