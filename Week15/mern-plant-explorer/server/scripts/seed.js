import mongoose from "mongoose";
import dotenv from "dotenv";
import Plant from "../models/Plant.js";

dotenv.config();

const plants = [
  {
    commonName: "Butterfly Weed",
    scientificName: "Asclepias tuberosa",
    category: "Perennial",
    sunlight: "Full Sun",
    moisture: "Dry",
    description: "A native milkweed with vivid orange flowers that provide nectar for butterflies and bees and leaves for monarch caterpillars.",
    matureSize: "1-3 ft tall",
    bloomSeason: ["Summer"],
    nativeRange: "Eastern and southwestern North America",
    wildlifeBenefits: ["Nectar for butterflies and bees", "Host plant for monarch caterpillars"],
    imageUrl: "/img/buhfuh.jpg"
  },
  {
    commonName: "Purple Coneflower",
    scientificName: "Echinacea purpurea",
    category: "Perennial",
    sunlight: "Full Sun",
    moisture: "Average",
    description: "A native flowering plant with distinctive daisy-like purple blooms, popular with pollinators.",
    matureSize: "2-5 ft tall",
    bloomSeason: ["Summer"],
    nativeRange: "Central and eastern United States",
    wildlifeBenefits: ["Nectar for pollinators", "Seeds for birds"],
    imageUrl: "/img/coneflower.jpg"
  },
  {
    commonName: "Mountain Laurel",
    scientificName: "Kalmia latifolia",
    category: "Shrub",
    sunlight: "Part Shade",
    moisture: "Moist",
    description: "An evergreen flowering shrub native to the eastern United States, with showy spring blooms.",
    matureSize: "5-15 ft tall",
    bloomSeason: ["Spring", "Summer"],
    nativeRange: "Eastern United States",
    wildlifeBenefits: ["Cover and nesting habitat for birds", "Nectar for native pollinators"],
    imageUrl: "/img/laurl.webp"
  },
  {
    commonName: "Black-Eyed Susan",
    scientificName: "Rudbeckia hirta",
    category: "Perennial",
    sunlight: "Full Sun",
    moisture: "Dry",
    description: "A bright native wildflower with golden petals and dark centers that attracts pollinators.",
    matureSize: "2-3 ft tall",
    bloomSeason: ["Summer", "Fall"],
    nativeRange: "Much of the United States and Canada",
    wildlifeBenefits: ["Nectar for bees and butterflies", "Seeds for birds"],
    imageUrl: "/img/native.jpg"
  },
  {
    commonName: "New England Aster",
    scientificName: "Symphyotrichum novae-angliae",
    category: "Perennial",
    sunlight: "Full Sun",
    moisture: "Moist",
    description: "A late-season native wildflower that provides nectar for pollinators before winter.",
    matureSize: "3-6 ft tall",
    bloomSeason: ["Summer", "Fall"],
    nativeRange: "Eastern and central North America",
    wildlifeBenefits: ["Late-season nectar for bees and butterflies"],
    imageUrl: "/img/aster.jpg"
  },
  {
    commonName: "Cardinal Flower",
    scientificName: "Lobelia cardinalis",
    category: "Perennial",
    sunlight: "Part Shade",
    moisture: "Moist",
    description: "A striking native wildflower with red blooms that thrives in rich, moist soil.",
    matureSize: "2-4 ft tall",
    bloomSeason: ["Summer"],
    nativeRange: "Eastern and central North America",
    wildlifeBenefits: ["Nectar for hummingbirds and native bees"],
    imageUrl: "/img/cardinal.jpg"
  },
  {
    commonName: "Wild Bergamot",
    scientificName: "Monarda fistulosa",
    category: "Perennial",
    sunlight: "Part Shade",
    moisture: "Average",
    description: "An aromatic native perennial with blooms that attract bees, butterflies, and hummingbirds.",
    matureSize: "2-4 ft tall",
    bloomSeason: ["Summer"],
    nativeRange: "North America east of the Rocky Mountains",
    wildlifeBenefits: ["Nectar for bees, butterflies, and hummingbirds"],
    imageUrl: "/img/bergamont.webp"
  },
  {
    commonName: "White Oak",
    scientificName: "Quercus alba",
    category: "Tree",
    sunlight: "Full Sun",
    moisture: "Moist",
    description: "A long-lived eastern North American oak whose acorns and foliage support abundant wildlife.",
    matureSize: "50-80 ft tall",
    bloomSeason: ["Spring"],
    nativeRange: "Eastern North America",
    wildlifeBenefits: ["Acorns for birds and mammals", "Host plant for native caterpillars"],
    imageUrl: "/img/whiteoak.jpg"
  },
  {
    commonName: "Spicebush",
    scientificName: "Lindera benzoin",
    category: "Shrub",
    sunlight: "Shade",
    moisture: "Moist",
    description: "A native woodland shrub that blooms early and produces berries for migrating birds.",
    matureSize: "6-12 ft tall",
    bloomSeason: ["Spring"],
    nativeRange: "Eastern North America",
    wildlifeBenefits: ["Host plant for spicebush swallowtail caterpillars", "Berries for migrating birds"],
    imageUrl: "/img/Spicebrush.webp"
  },
  {
    commonName: "Switchgrass",
    scientificName: "Panicum virgatum",
    category: "Grass",
    sunlight: "Full Sun",
    moisture: "Moist",
    description: "A native grass that provides seeds, shelter, and nesting material for birds.",
    matureSize: "3-6 ft tall",
    bloomSeason: ["Summer"],
    nativeRange: "North America",
    wildlifeBenefits: ["Seeds and shelter for birds", "Cover for small wildlife"],
    imageUrl: "/img/SwitchGrass.jpg"
  }
];

try {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/native_plant_explorer");
  await Plant.bulkWrite(plants.map(plant => ({
    updateOne: {
      filter: { scientificName: plant.scientificName },
      update: { $set: plant },
      upsert: true
    }
  })));
  console.log(`Seeded ${plants.length} plants.`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
