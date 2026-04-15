import { Schema, model, models, type InferSchemaType } from "mongoose";

const leadSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
      index: true
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000
    },
    source: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    }
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false
    }
  }
);

leadSchema.index({ createdAt: -1 });

export type LeadDocument = InferSchemaType<typeof leadSchema> & {
  _id: string;
  createdAt: Date;
};

export const Lead = models.Lead || model("Lead", leadSchema);
