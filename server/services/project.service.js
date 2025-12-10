import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';
import Project from '../models/Project.js';
import User from '../models/User.js';
import { storageDriver } from '../config/cloud.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pdfDir = path.join(__dirname, '..', 'uploads');

const projection = '-__v';

export const createProject = async (payload) => {
  const project = await Project.create(payload);
  return project.populate('owner', 'name email university');
};

export const updateProject = async (projectId, userId, payload, newScreenshots = []) => {
  const project = await Project.findOne({ _id: projectId, owner: userId });
  if (!project) throw new Error('Project not found or unauthorized');
  
  // Merge new screenshots with existing ones if provided
  if (newScreenshots.length > 0) {
    project.screenshots = [...(project.screenshots || []), ...newScreenshots];
  }
  
  // Update other fields
  Object.keys(payload).forEach((key) => {
    if (key !== 'screenshots' && payload[key] !== undefined) {
      project[key] = payload[key];
    }
  });
  
  await project.save();
  return project.populate('owner collaborators', 'name email university');
};

export const deleteProject = async (projectId, userId) => {
  const project = await Project.findOneAndDelete({ _id: projectId, owner: userId });
  if (!project) throw new Error('Project not found or unauthorized');
  return true;
};

export const listProjects = async ({ filters = {}, page = 1, limit = 12 }) => {
  const conditions = {};
  if (filters.owner) conditions.owner = filters.owner;
  if (filters.visibility) conditions.visibility = filters.visibility;
  if (filters.university) conditions.university = filters.university;
  if (Array.isArray(filters.tags) && filters.tags.length) conditions.tags = { $in: filters.tags };
  if (Array.isArray(filters.stack) && filters.stack.length) conditions.techStack = { $in: filters.stack };
  if (filters.q) {
    conditions.$text = { $search: filters.q };
  }

  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Project.find(conditions)
      .skip(skip)
      .limit(limit)
      .sort('-createdAt')
      .select(projection)
      .populate('owner collaborators', 'name university'),
    Project.countDocuments(conditions),
  ]);
  return {
    items,
    meta: {
      total,
      page,
      pages: Math.ceil(total / limit),
    },
  };
};

export const listUserProjects = async ({ userId, page = 1, limit = 12 }) => {
  const skip = (page - 1) * limit;
  const query = {
    $or: [{ owner: userId }, { collaborators: userId }],
  };
  const [items, total] = await Promise.all([
    Project.find(query)
      .skip(skip)
      .limit(limit)
      .sort('-updatedAt')
      .populate('owner collaborators', 'name email')
      .select(projection),
    Project.countDocuments(query),
  ]);
  return {
    items,
    meta: {
      total,
      page,
      pages: Math.ceil(total / limit),
    },
  };
};

export const getProjectById = async (id) => {
  const project = await Project.findById(id).populate('owner collaborators', 'name email university');
  return project;
};

export const addCollaborator = async (projectId, ownerId, collaboratorId) => {
  const project = await Project.findOne({ _id: projectId, owner: ownerId });
  if (!project) throw new Error('Project not found or unauthorized');
  
  // Prevent adding owner as collaborator
  if (String(ownerId) === String(collaboratorId)) {
    throw new Error('Cannot add project owner as collaborator');
  }
  
  // Check if user exists
  const user = await User.findById(collaboratorId);
  if (!user) throw new Error('User not found');
  
  // Check if already a collaborator
  const collaboratorIds = project.collaborators.map((c) => String(c));
  if (collaboratorIds.includes(String(collaboratorId))) {
    throw new Error('User is already a collaborator');
  }
  
  project.collaborators.push(collaboratorId);
  await project.save();
  return project.populate('owner collaborators', 'name email university');
};

export const removeCollaborator = async (projectId, ownerId, collaboratorId) => {
  const project = await Project.findOne({ _id: projectId, owner: ownerId });
  if (!project) throw new Error('Project not found or unauthorized');
  
  // Prevent removing owner
  if (String(ownerId) === String(collaboratorId)) {
    throw new Error('Cannot remove project owner');
  }
  
  project.collaborators = project.collaborators.filter((id) => String(id) !== String(collaboratorId));
  await project.save();
  return project.populate('owner collaborators', 'name email university');
};

export const uploadScreenshots = async (files = []) => {
  const uploads = await Promise.all(
    files.map(async (file) => {
      const uploaded = await storageDriver.upload(file);
      return { url: uploaded.url, key: uploaded.key, label: file.originalname };
    }),
  );
  return uploads;
};

export const generateProjectPdf = async (project) => {
  if (!fs.existsSync(pdfDir)) fs.mkdirSync(pdfDir, { recursive: true });
  const pdfPath = path.join(pdfDir, `${project._id}-summary.pdf`);
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  const html = `
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; }
          h1 { color: #111827; }
          h2 { color: #2563eb; margin-top: 32px; }
          ul { padding-left: 18px; }
          .meta { margin-top: 4px; color: #4b5563; }
        </style>
      </head>
      <body>
        <h1>${project.title}</h1>
        <p class="meta">University: ${project.university} • Visibility: ${project.visibility}</p>
        <h2>Summary</h2>
        <p>${project.summary}</p>
        <h2>Description</h2>
        <p>${project.description}</p>
        <h2>Tags</h2>
        <ul>${(project.tags || []).map((tag) => `<li>${tag}</li>`).join('')}</ul>
        <h2>Tech Stack</h2>
        <ul>${(project.techStack || []).map((stack) => `<li>${stack}</li>`).join('')}</ul>
      </body>
    </html>
  `;
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.pdf({ path: pdfPath, format: 'A4' });
  await browser.close();
  return { url: `/uploads/${path.basename(pdfPath)}`, key: path.basename(pdfPath) };
};

