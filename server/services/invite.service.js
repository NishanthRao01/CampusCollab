import crypto from 'crypto';
import Invite from '../models/Invite.js';
import Project from '../models/Project.js';
import User from '../models/User.js';
import { sendEmail } from '../utils/email.js';

export const createInvite = async ({ projectId, ownerId, email }) => {
  const project = await Project.findOne({ _id: projectId, owner: ownerId }).populate('owner', 'name');
  if (!project) throw new Error('Project not found or unauthorized');
  const token = crypto.randomBytes(24).toString('hex');

  const invite = await Invite.create({
    project: projectId,
    invitedBy: ownerId,
    email: email.toLowerCase(),
    token,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 7,
  });

  await sendEmail({
    to: invite.email,
    subject: `Collaboration invite for ${project.title}`,
    html: `<p>${project.owner.name} invited you to collaborate on ${project.title}.</p><p>Use this token to accept: <strong>${token}</strong></p>`,
  });

  return invite;
};

export const acceptInvite = async ({ token, userId }) => {
  const invite = await Invite.findOne({ token, status: 'pending', expiresAt: { $gt: Date.now() } });
  if (!invite) throw new Error('Invalid or expired invite');

  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  // Verify email matches invite
  if (user.email.toLowerCase() !== invite.email.toLowerCase()) {
    throw new Error('This invite was sent to a different email address');
  }

  const project = await Project.findById(invite.project);
  if (!project) throw new Error('Project not found');

  // Check if already a collaborator
  const collaboratorIds = project.collaborators.map((c) => String(c));
  if (!collaboratorIds.includes(String(userId))) {
    project.collaborators.push(userId);
    await project.save();
  }

  invite.status = 'accepted';
  await invite.save();
  return project;
};

