import { Schema, model, models } from 'mongoose';

const socialSchema = new Schema({
  github: String,
  linkedin: String,
  twitter: String,
  email: String,
});

export const Social =
  models.Social || model('Social', socialSchema);