import { Schema, model, models } from 'mongoose';

const experienceSchema = new Schema(
  {
    company: String,
    role: String,
    description: String,
    startDate: Date,
    endDate: Date,
    current: Boolean,
  },
  {
    timestamps: true,
  },
);

export const Experience =
  models.Experience ||
  model('Experience', experienceSchema);