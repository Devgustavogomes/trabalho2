import { Router } from 'express';
import { AuditController } from '../controllers/AuditController.ts';

const router = Router();
const controller = new AuditController();

router.get('/', controller.list);
router.post('/', controller.create);

export default router;
