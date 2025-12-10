import {
  createProject,
  updateProject,
  deleteProject,
  listProjects,
  listUserProjects,
  getProjectById,
  addCollaborator,
  removeCollaborator,
  uploadScreenshots,
  generateProjectPdf,
} from '../services/project.service.js';
import { successResponse, paginatedResponse } from '../utils/response.js';

const parseArray = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value.split(',').map((item) => item.trim()).filter(Boolean);
};

export const createProjectController = async (req, res, next) => {
  try {
    const { title, summary, description, visibility = 'public' } = req.body;
    const tags = parseArray(req.body.tags);
    const techStack = parseArray(req.body.techStack);
    const screenshots = req.files ? await uploadScreenshots(req.files) : [];
    const payload = {
      title,
      summary,
      description,
      visibility,
      tags,
      techStack,
      owner: req.user.id,
      university: req.user.university || req.body.university || 'Unknown',
      screenshots,
    };
    const project = await createProject(payload);
    return successResponse(res, { data: { project }, status: 201, message: 'Project created' });
  } catch (error) {
    next(error);
  }
};

export const updateProjectController = async (req, res, next) => {
  try {
    const tags = parseArray(req.body.tags);
    const techStack = parseArray(req.body.techStack);
    const newScreenshots = req.files && req.files.length > 0 ? await uploadScreenshots(req.files) : [];
    const updates = {
      ...req.body,
      ...(tags.length ? { tags } : {}),
      ...(techStack.length ? { techStack } : {}),
    };
    const project = await updateProject(req.params.id, req.user.id, updates, newScreenshots);
    return successResponse(res, { data: { project }, message: 'Project updated' });
  } catch (error) {
    next(error);
  }
};

export const deleteProjectController = async (req, res, next) => {
  try {
    await deleteProject(req.params.id, req.user.id);
    return successResponse(res, { message: 'Project deleted' });
  } catch (error) {
    next(error);
  }
};

export const listProjectsController = async (req, res, next) => {
  try {
    const filters = {
      q: req.query.q,
      university: req.query.university,
      tags: parseArray(req.query.tags),
      stack: parseArray(req.query.stack),
      visibility: req.query.visibility || 'public',
    };
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 12;
    const result = await listProjects({ filters, page, limit });
    return paginatedResponse(res, {
      data: result.items,
      meta: result.meta,
    });
  } catch (error) {
    next(error);
  }
};

export const myProjectsController = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 12;
    const { items, meta } = await listUserProjects({ userId: req.user.id, page, limit });
    return paginatedResponse(res, { data: items, meta });
  } catch (error) {
    next(error);
  }
};

export const getProjectController = async (req, res, next) => {
  try {
    const project = await getProjectById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (project.visibility === 'private') {
      const requesterId = req.user?._id?.toString() || req.user?.id;
      const ownerId = project.owner?._id?.toString() || project.owner.toString();
      const collaborators = (project.collaborators || []).map((c) => c._id?.toString() || c.toString());
      if (!requesterId || (ownerId !== requesterId && !collaborators.includes(requesterId))) {
        return res.status(403).json({ message: 'Unauthorized' });
      }
    }
    return successResponse(res, { data: { project } });
  } catch (error) {
    next(error);
  }
};

export const addCollaboratorController = async (req, res, next) => {
  try {
    const project = await addCollaborator(req.params.id, req.user.id, req.body.userId);
    return successResponse(res, { data: { project }, message: 'Collaborator added' });
  } catch (error) {
    next(error);
  }
};

export const removeCollaboratorController = async (req, res, next) => {
  try {
    const project = await removeCollaborator(req.params.id, req.user.id, req.body.userId);
    return successResponse(res, { data: { project }, message: 'Collaborator removed' });
  } catch (error) {
    next(error);
  }
};

export const exportProjectPdfController = async (req, res, next) => {
  try {
    const project = await getProjectById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.owner.toString() !== req.user.id && project.visibility !== 'public') {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    const pdf = await generateProjectPdf(project);
    project.pdfExportUrl = pdf.url;
    await project.save();
    return successResponse(res, { data: { pdf }, message: 'PDF generated' });
  } catch (error) {
    next(error);
  }
};

