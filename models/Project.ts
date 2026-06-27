import { Schema, model, models } from 'mongoose';

const projectSchema = new Schema(
  {
    title: String,
    slug: String,
    description: String,
    cover: String,

    technologies: [String],

    github: String,
    demo: String,

    featured: {
      type: Boolean,
      default: false,
    },

    published: {
      type: Boolean,
      default: true,
    },

    order: Number,
  },
  {
    timestamps: true,
  },
);

export const Project =
  models.Project || model('Project', projectSchema);