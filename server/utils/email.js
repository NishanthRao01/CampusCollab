import nodemailer from 'nodemailer';
import env from '../config/env.js';

let transporter;

if (env.email.host && env.email.user) {
  transporter = nodemailer.createTransport({
    host: env.email.host,
    port: Number(env.email.port) || 587,
    secure: false,
    auth: {
      user: env.email.user,
      pass: env.email.pass,
    },
  });
}

export const sendEmail = async ({ to, subject, html }) => {
  if (!transporter) {
    console.info('[EmailStub]', { to, subject });
    return true;
  }

  await transporter.sendMail({
    from: env.email.from,
    to,
    subject,
    html,
  });

  return true;
};

