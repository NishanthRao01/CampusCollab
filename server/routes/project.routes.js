import { Router } from 'express';
import { body } from 'express-validator';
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
  validate([body('title').optional().isString(), body('summary').optional().isString()]),
  updateProjectController,
);

router.delete('/:id', authenticate, deleteProjectController);

router.post('/:id/collaborators', authenticate, validate([body('userId').notEmpty()]), addCollaboratorController);
router.delete(
  '/:id/collaborators',
  authenticate,
  validate([body('userId').notEmpty()]),
  removeCollaboratorController,
);

router.post('/:id/pdf', authenticate, exportProjectPdfController);

export default router;

