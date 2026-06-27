import { Schema, model, models } from 'mongoose';

const settingSchema = new Schema({
  siteName: String,
  description: String,
  logo: String,
  favicon: String,
});

export const Setting =
  models.Setting || model('Setting', settingSchema);