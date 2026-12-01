import { Router } from 'express';
import { AppointmentController } from '../controllers/AppointmentController.ts';

const router = Router();
const controller = new AppointmentController();

router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);

export default router;
