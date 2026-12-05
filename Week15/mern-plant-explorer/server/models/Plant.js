import mongoose from "mongoose";

const plantSchema = new mongoose.Schema({
  commonName: { type: String, required: true, trim: true },
  scientificName: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  sunlight: { type: String, required: true },
  moisture: { type: String, required: true },
  matureSize: { type: String, default: "" },
  bloomSeason: { type: [String], default: [] },
  nativeRange: { type: String, default: "" },
  wildlifeBenefits: { type: [String], default: [] },
  imageUrl: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Plant", plantSchema);
