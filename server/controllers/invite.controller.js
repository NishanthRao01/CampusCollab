import { createInvite, acceptInvite } from '../services/invite.service.js';
import { successResponse } from '../utils/response.js';

export const createInviteController = async (req, res, next) => {
  try {
    const invite = await createInvite({
      projectId: req.body.projectId,
      ownerId: req.user.id,
      email: req.body.email,
    });
    return successResponse(res, { data: { invite }, status: 201, message: 'Invite sent' });
  } catch (error) {
    next(error);
  }
};

export const acceptInviteController = async (req, res, next) => {
  try {
    const project = await acceptInvite({ token: req.body.token, userId: req.user.id });
    return successResponse(res, { data: { project }, message: 'Invite accepted' });
  } catch (error) {
    next(error);
  }
};

