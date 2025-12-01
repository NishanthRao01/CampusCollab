import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../config/db.js';
import User from '../models/User.js';
import Project from '../models/Project.js';
import Invite from '../models/Invite.js';

const universities = ['Northbridge University', 'Summit Tech', 'Coastal Arts College'];

const skillsPool = ['React', 'Node.js', 'MongoDB', 'Docker', 'Figma', 'Python', 'TensorFlow', 'AWS'];

const randomFrom = (arr, count = 2) =>
  arr
    .sort(() => 0.5 - Math.random())
    .slice(0, count);

const seed = async () => {
  await connectDB();
  await Promise.all([User.deleteMany(), Project.deleteMany(), Invite.deleteMany()]);

  const users = await User.insertMany(
    Array.from({ length: 6 }).map((_, idx) => ({
      name: `Student ${idx + 1}`,
      email: `student${idx + 1}@campus.test`,
      password: 'Password123!',
      university: universities[idx % universities.length],
      skills: randomFrom(skillsPool, 3),
      bio: 'Passionate about cross-campus collaboration.',
    })),
  );

  const projects = await Project.insertMany(
    Array.from({ length: 8 }).map((_, idx) => ({
      title: `Project ${idx + 1}`,
      summary: 'A collaborative initiative empowering students.',
      description:
        'Detailed description showcasing goals, milestones, and collaboration opportunities.',
      owner: users[idx % users.length]._id,
      university: users[idx % users.length].university,
      visibility: idx % 2 === 0 ? 'public' : 'private',
      tags: randomFrom(['AI', 'Web', 'Mobile', 'Education', 'Health'], 3),
      techStack: randomFrom(['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'], 3),
    })),
  );

  console.log(`Seeded ${users.length} users and ${projects.length} projects`);
  await disconnectDB();
  mongoose.connection.close();
};

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

