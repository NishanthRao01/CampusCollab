import jwt from 'jsonwebtoken';
import env from '../config/env.js';

export const signAccessToken = (userId) =>
  jwt.sign({ sub: userId }, env.jwt.accessSecret, { expiresIn: env.jwt.accessExpiresIn });

export const signRefreshToken = (userId, tokenId) =>
  jwt.sign({ sub: userId, tokenId }, env.jwt.refreshSecret, { expiresIn: env.jwt.refreshExpiresIn });

export const verifyRefreshToken = (token) => jwt.verify(token, env.jwt.refreshSecret);

export const attachAuthCookies = (res, accessToken, refreshToken) => {
  const cookieOptions = {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
  };

  res.cookie('accessToken', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
  res.cookie('refreshToken', refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
};

export const clearAuthCookies = (res) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
};

