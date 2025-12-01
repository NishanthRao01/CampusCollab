import { Router } from 'express';
import { body } from 'express-validator';
import {
  register,
  login,
  refresh,
  logout,
  me,
  updateMe,
  forgotPassword,
  resetPasswordController,
  verifyEmail,
  resendVerify,
} from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.post(
  '/register',
  validate([
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 8 }),
  ]),
  register,
);

router.post('/login', validate([body('email').isEmail(), body('password').notEmpty()]), login);
router.post('/refresh', refresh);
router.post('/logout', logout);

router.get('/me', authenticate, me);
router.put(
  '/me',
  authenticate,
  validate([body('name').optional().isString(), body('skills').optional().isArray()]),
  updateMe,
);

router.post('/forgot-password', validate([body('email').isEmail()]), forgotPassword);
router.post(
  '/reset-password',
  validate([body('token').notEmpty(), body('password').isLength({ min: 8 })]),
  resetPasswordController,
);

router.post('/verify-email', validate([body('email').isEmail(), body('token').notEmpty()]), verifyEmail);
router.post('/resend-verification', validate([body('email').isEmail()]), resendVerify);

export default router;

