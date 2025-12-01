import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema(
  {
    url: String,
    key: String,
    label: String,
  },
  { _id: false },
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    summary: { type: String, required: true },
    description: { type: String, default: '' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    collaborators: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    university: { type: String, required: true },
    visibility: { type: String, enum: ['public', 'private'], default: 'public' },
    tags: [{ type: String }],
    techStack: [{ type: String }],
    screenshots: [fileSchema],
    attachments: [fileSchema],
    pdfExportUrl: { type: String, default: '' },
  },
  { timestamps: true },
);

projectSchema.index({ title: 'text', summary: 'text', description: 'text', tags: 'text' });

const Project = mongoose.model('Project', projectSchema);

export default Project;

