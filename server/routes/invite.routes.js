import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createInviteController, acceptInviteController } from '../controllers/invite.controller.js';

const router = Router();

router.post('/', authenticate, validate([body('email').isEmail(), body('projectId').notEmpty()]), createInviteController);
router.post('/accept', authenticate, validate([body('token').notEmpty()]), acceptInviteController);

export default router;

