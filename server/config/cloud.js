import env from './env.js';

const drivers = {
  local: {
    name: 'local',
    async upload(file) {
      return {
        url: `/uploads/${file.filename}`,
        key: file.filename,
      };
    },
    async remove() {
      return true;
    },
  },
  cloudinary: {
    name: 'cloudinary',
    async upload(file) {
      console.warn('Cloudinary upload not configured. Returning local path.');
      return {
        url: `/uploads/${file.filename}`,
        key: file.filename,
      };
    },
    async remove() {
      return true;
    },
  },
  s3: {
    name: 's3',
    async upload(file) {
      console.warn('S3 upload not configured. Returning local path.');
      return {
        url: `/uploads/${file.filename}`,
        key: file.filename,
      };
    },
    async remove() {
      return true;
    },
  },
};

export const storageDriver = drivers[env.storageDriver] || drivers.local;

