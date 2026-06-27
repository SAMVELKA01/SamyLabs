import { Schema, model, models } from 'mongoose';

const certificationSchema = new Schema(
  {
    title: String,
    issuer: String,
    date: Date,
    credentialUrl: String,
  },
  {
    timestamps: true,
  },
);

export const Certification =
  models.Certification ||
  model('Certification', certificationSchema);