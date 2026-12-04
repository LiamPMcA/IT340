import mongoose from "mongoose";

export const PLANT_CATEGORIES = [
  "Houseplant",
  "Flowering",
  "Succulent",
  "Herb",
  "Tree",
  "Other",
];

const plantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    species: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: PLANT_CATEGORIES,
      default: "Other",
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Plant", plantSchema);