import crypto from 'crypto';
import User from '../models/User.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.js';
import { sendEmail } from '../utils/email.js';

const generateTokenId = () => crypto.randomUUID();

const trimRefreshTokens = (tokens = []) => {
  const MAX_TOKENS = 5;
  if (tokens.length <= MAX_TOKENS) return tokens;
  return tokens.slice(tokens.length - MAX_TOKENS);
};

const issueTokens = async (user, options = {}) => {
  if (options.invalidateTokenId) {
    user.refreshTokens = user.refreshTokens.filter((token) => token !== options.invalidateTokenId);
  }
  const tokenId = generateTokenId();
  user.refreshTokens = trimRefreshTokens([...user.refreshTokens, tokenId]);
  await user.save();

  const accessToken = signAccessToken(user.id);
  const refreshToken = signRefreshToken(user.id, tokenId);

  return { accessToken, refreshToken };
};

export const registerUser = async (payload) => {
  const existing = await User.findOne({ email: payload.email.toLowerCase() });
  if (existing) {
    throw new Error('Email already registered');
  }
  const emailVerifyToken = crypto.randomBytes(20).toString('hex');
  const user = await User.create({
    ...payload,
    email: payload.email.toLowerCase(),
    emailVerifyToken,
  });

  await sendEmail({
    to: user.email,
    subject: 'Verify your CampusCollab account',
    html: `<p>Use this token to verify your account: <strong>${emailVerifyToken}</strong></p>`,
  });

  const tokens = await issueTokens(user);
  return { user, tokens };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  const tokens = await issueTokens(user);
  return { user, tokens };
};

export const refreshSession = async (refreshToken) => {
  if (!refreshToken) throw new Error('Missing refresh token');
  const payload = verifyRefreshToken(refreshToken);
  const user = await User.findById(payload.sub);
  if (!user) throw new Error('User not found');
  if (!user.refreshTokens.includes(payload.tokenId)) {
    throw new Error('Token revoked');
  }
  const tokens = await issueTokens(user, { invalidateTokenId: payload.tokenId });
  return { user, tokens };
};

export const logoutUser = async (refreshToken) => {
  if (!refreshToken) return true;
  const payload = verifyRefreshToken(refreshToken);
  const user = await User.findById(payload.sub);
  if (!user) return true;
  user.refreshTokens = user.refreshTokens.filter((t) => t !== payload.tokenId);
  await user.save();
  return true;
};

export const requestPasswordReset = async (email) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return true;
  const resetToken = crypto.randomBytes(20).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  user.resetPasswordExpires = Date.now() + 1000 * 60 * 30;
  await user.save();

  await sendEmail({
    to: user.email,
    subject: 'Reset your CampusCollab password',
    html: `<p>Use this token to reset your password: <strong>${resetToken}</strong></p>`,
  });

  return true;
};

export const resetPassword = async ({ token, password }) => {
  const hashed = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashed,
    resetPasswordExpires: { $gt: Date.now() },
  });
  if (!user) throw new Error('Invalid or expired token');
  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();
  return true;
};

export const verifyEmailToken = async ({ email, token }) => {
  const user = await User.findOne({ email: email.toLowerCase(), emailVerifyToken: token });
  if (!user) throw new Error('Invalid token');
  user.emailVerifyToken = undefined;
  user.emailVerified = true;
  await user.save();
  return user;
};

export const resendVerification = async (email) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) throw new Error('User not found');
  const emailVerifyToken = crypto.randomBytes(20).toString('hex');
  user.emailVerifyToken = emailVerifyToken;
  await user.save();
  await sendEmail({
    to: user.email,
    subject: 'Verify your CampusCollab account',
    html: `<p>Use this token to verify your account: <strong>${emailVerifyToken}</strong></p>`,
  });
  return true;
};

export const updateProfile = async (userId, payload) => {
  const allowedFields = ['name', 'university', 'bio', 'skills', 'avatar', 'resumeUrl'];
  const updates = {};
  allowedFields.forEach((field) => {
    if (payload[field] !== undefined) updates[field] = payload[field];
  });
  const user = await User.findByIdAndUpdate(userId, updates, { new: true, runValidators: true }).select(
    '-password',
  );
  return user;
};

export const getProfile = async (userId) => {
  const user = await User.findById(userId).select('-password');
  return user;
};

