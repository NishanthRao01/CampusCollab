import {
  registerUser,
  loginUser,
  refreshSession,
  logoutUser,
  requestPasswordReset,
  resetPassword,
  verifyEmailToken,
  resendVerification,
  updateProfile,
  getProfile,
} from '../services/auth.service.js';
import { attachAuthCookies, clearAuthCookies } from '../utils/jwt.js';
import { successResponse } from '../utils/response.js';

const sanitizeUser = (user) => {
  const obj = user.toObject ? user.toObject() : user;
  delete obj.password;
  delete obj.refreshTokens;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  return obj;
};

export const register = async (req, res, next) => {
  try {
    const { user, tokens } = await registerUser(req.body);
    attachAuthCookies(res, tokens.accessToken, tokens.refreshToken);
    return successResponse(res, { data: { user: sanitizeUser(user) }, status: 201, message: 'Registered' });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { user, tokens } = await loginUser(req.body);
    attachAuthCookies(res, tokens.accessToken, tokens.refreshToken);
    return successResponse(res, { data: { user: sanitizeUser(user) }, message: 'Logged in' });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken || req.body.refreshToken;
    const { user, tokens } = await refreshSession(refreshToken);
    attachAuthCookies(res, tokens.accessToken, tokens.refreshToken);
    return successResponse(res, { data: { user: sanitizeUser(user) }, message: 'Session refreshed' });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken || req.body.refreshToken;
    await logoutUser(refreshToken);
    clearAuthCookies(res);
    return successResponse(res, { message: 'Logged out' });
  } catch (error) {
    next(error);
  }
};

export const me = async (req, res, next) => {
  try {
    const user = await getProfile(req.user.id);
    return successResponse(res, { data: { user: sanitizeUser(user) } });
  } catch (error) {
    next(error);
  }
};

export const updateMe = async (req, res, next) => {
  try {
    const user = await updateProfile(req.user.id, req.body);
    return successResponse(res, { data: { user: sanitizeUser(user) }, message: 'Profile updated' });
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    await requestPasswordReset(req.body.email);
    return successResponse(res, { message: 'If the account exists, a token was sent' });
  } catch (error) {
    next(error);
  }
};

export const resetPasswordController = async (req, res, next) => {
  try {
    await resetPassword(req.body);
    return successResponse(res, { message: 'Password updated' });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const user = await verifyEmailToken(req.body);
    return successResponse(res, { data: { user: sanitizeUser(user) }, message: 'Email verified' });
  } catch (error) {
    next(error);
  }
};

export const resendVerify = async (req, res, next) => {
  try {
    await resendVerification(req.body.email);
    return successResponse(res, { message: 'Verification email sent' });
  } catch (error) {
    next(error);
  }
};

