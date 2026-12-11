import express from "express";
import mongoose from "mongoose";
import Plant from "../models/Plant.js";

const router = express.Router();
const editableFields = [
  "commonName",
  "scientificName",
  "description",
  "category",
  "sunlight",
  "moisture",
  "matureSize",
  "bloomSeason",
  "nativeRange",
  "wildlifeBenefits",
  "imageUrl"
];

const getPlantInput = body => Object.fromEntries(
  editableFields
    .filter(field => Object.prototype.hasOwnProperty.call(body || {}, field))
    .map(field => [field, body[field]])
);

// Advanced search + combinable filters + sorting.
router.get("/", async (req, res, next) => {
  try {
    const { search = "", category = "", sunlight = "", moisture = "", sort = "name-asc" } = req.query;
    const query = {};

    if (search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      query.$or = [
        { commonName: regex },
        { scientificName: regex },
        { description: regex }
      ];
    }
    if (category) query.category = category;
    if (sunlight) query.sunlight = sunlight;
    if (moisture) query.moisture = moisture;

    const sortOptions = {
      "name-asc": { commonName: 1 },
      "name-desc": { commonName: -1 },
      "newest": { createdAt: -1 }
    };
    const plants = await Plant.find(query).sort(sortOptions[sort] || sortOptions["name-asc"]);
    res.json({ count: plants.length, plants });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const plant = await Plant.create(getPlantInput(req.body));
    res.status(201).json(plant);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid plant ID." });
  }

  try {
    const plant = await Plant.findByIdAndUpdate(
      req.params.id,
      getPlantInput(req.body),
      { new: true, runValidators: true }
    );
    if (!plant) return res.status(404).json({ message: "Plant not found." });
    res.json(plant);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid plant ID." });
  }

  try {
    const plant = await Plant.findByIdAndDelete(req.params.id);
    if (!plant) return res.status(404).json({ message: "Plant not found." });
    res.json({ message: "Plant deleted." });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid plant ID." });
  }

  try {
    const plant = await Plant.findById(req.params.id);
    if (!plant) return res.status(404).json({ message: "Plant not found." });
    res.json(plant);
  } catch (error) {
    next(error);
  }
});

export default router;
