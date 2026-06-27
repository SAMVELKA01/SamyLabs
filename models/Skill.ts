import { Schema, model, models } from 'mongoose';

const skillSchema = new Schema({
  name: String,
  category: String,
  icon: String,
  order: Number,
});

export const Skill =
  models.Skill || model('Skill', skillSchema);