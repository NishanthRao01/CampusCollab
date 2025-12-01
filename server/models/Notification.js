import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['invite', 'project', 'system'],
      default: 'system',
    },
    title: { type: String, required: true },
    body: { type: String, required: true },
    metadata: {
      type: Map,
      of: String,
      default: {},
    },
    readAt: { type: Date },
  },
  { timestamps: true },
);

notificationSchema.methods.markAsRead = function markAsRead() {
  this.readAt = new Date();
  return this.save();
};

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;


