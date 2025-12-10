import { Router } from 'express';
import { body, param } from 'express-validator';
import mongoose from 'mongoose';
import {
  createProjectController,
  updateProjectController,
  deleteProjectController,
  listProjectsController,
  myProjectsController,
  getProjectController,
  addCollaboratorController,
  removeCollaboratorController,
  exportProjectPdfController,
} from '../controllers/project.controller.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { upload } from '../utils/fileUpload.js';

const router = Router();

router.get('/', listProjectsController);
router.get('/my', authenticate, myProjectsController);
router.get('/:id', optionalAuth, getProjectController);

router.post(
  '/',
  authenticate,
  upload.array('screenshots', 4),
  validate([body('title').notEmpty(), body('summary').notEmpty()]),
  createProjectController,
);

router.put(
  '/:id',
  authenticate,
  upload.array('screenshots', 4),
  validate([
    body('title').optional().isString(),
    body('summary').optional().isString(),
    body('tags').optional().custom((value) => {
      if (typeof value === 'string' || Array.isArray(value)) return true;
      throw new Error('Tags must be a string or array');
    }),
    body('techStack').optional().custom((value) => {
      if (typeof value === 'string' || Array.isArray(value)) return true;
      throw new Error('Tech stack must be a string or array');
    }),
  ]),
  updateProjectController,
);

router.delete('/:id', authenticate, deleteProjectController);

router.post(
  '/:id/collaborators',
  authenticate,
  validate([
    body('userId')
      .notEmpty()
      .withMessage('User ID is required')
      .custom((value) => {
        if (!mongoose.Types.ObjectId.isValid(value)) {
          throw new Error('Invalid user ID format');
        }
        return true;
      }),
  ]),
  addCollaboratorController,
);
router.delete(
  '/:id/collaborators',
  authenticate,
  validate([
    body('userId')
      .notEmpty()
      .withMessage('User ID is required')
      .custom((value) => {
        if (!mongoose.Types.ObjectId.isValid(value)) {
          throw new Error('Invalid user ID format');
        }
        return true;
      }),
  ]),
  removeCollaboratorController,
);

router.post('/:id/pdf', authenticate, exportProjectPdfController);

export default router;

