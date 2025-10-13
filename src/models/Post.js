import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema(
  {
    englishText: {
      type: String,
      required: true,
    },
    hindiText: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Post || mongoose.model('Post', PostSchema);