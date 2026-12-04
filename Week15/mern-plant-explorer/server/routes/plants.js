import express from "express";
import Plant from "../models/Plant.js";

const router = express.Router();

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

router.get("/:id", async (req, res, next) => {
  try {
    const plant = await Plant.findById(req.params.id);
    if (!plant) return res.status(404).json({ message: "Plant not found." });
    res.json(plant);
  } catch (error) {
    next(error);
  }
});

export default router;
