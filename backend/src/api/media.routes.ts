import { Router } from 'express';
import multer from 'multer';
import { MediaController } from './media.controller';
import { authMiddleware } from '../core/middlewares/auth.middleware';
import { tenantMiddleware } from '../core/middlewares/tenant.middleware';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(authMiddleware);
router.use(tenantMiddleware);

router.post('/upload', upload.single('file'), MediaController.upload);
router.get('/', MediaController.listMedia);

export const MediaRoutes = router;
