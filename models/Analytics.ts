import { Schema, model, models, type InferSchemaType } from "mongoose";

const analyticsSchema = new Schema(
  {
    page: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    visits: {
      type: Number,
      required: true,
      default: 0
    },
    timestamp: {
      type: Date,
      required: true
    }
  },
  {
    versionKey: false
  }
);

analyticsSchema.index({ page: 1, timestamp: 1 }, { unique: true });
analyticsSchema.index({ timestamp: -1 });

export type AnalyticsDocument = InferSchemaType<typeof analyticsSchema> & {
  _id: string;
};

export const Analytics = models.Analytics || model("Analytics", analyticsSchema);
