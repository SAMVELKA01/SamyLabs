import { Schema, model, models } from 'mongoose';

const mediaSchema = new Schema(
  {
    url: String,
    publicId: String,
    type: String,
    folder: String,
  },
  {
    timestamps: true,
  },
);

export const Media =
  models.Media || model('Media', mediaSchema);