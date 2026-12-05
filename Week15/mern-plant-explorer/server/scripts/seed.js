import mongoose from "mongoose";
import dotenv from "dotenv";
import Plant from "../models/Plant.js";

dotenv.config();
const plants = [
  { commonName:"Purple Coneflower", scientificName:"Echinacea purpurea", category:"Perennial", sunlight:"Full Sun", moisture:"Dry", description:"A hardy prairie flower with purple petals and a prominent copper-colored center. Attracts bees and butterflies.", matureSize:"2-5 ft tall, 1-2 ft wide", bloomSeason:["Summer", "Early Fall"], nativeRange:"Central and eastern United States", wildlifeBenefits:["Nectar for bees and butterflies", "Seeds for birds"], imageUrl:"https://images.unsplash.com/photo-1597848212624-e6cnty9f7d5c?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Black-Eyed Susan", scientificName:"Rudbeckia hirta", category:"Perennial", sunlight:"Full Sun", moisture:" متوسط", description:"Bright golden-yellow flowers with dark centers. A cheerful, pollinator-friendly native that tolerates many garden conditions.", matureSize:"1-3 ft tall, 1-2 ft wide", bloomSeason:["Summer", "Fall"], nativeRange:"Much of the United States and Canada", wildlifeBenefits:["Pollen and nectar for pollinators", "Seeds for birds"], imageUrl:"https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Butterfly Milkweed", scientificName:"Asclepias tuberosa", category:"Perennial", sunlight:"Full Sun", moisture:"Dry", description:"Clusters of vivid orange flowers provide an important nectar source and host plant for monarch butterflies.", matureSize:"1-2.5 ft tall, 1-1.5 ft wide", bloomSeason:["Summer"], nativeRange:"Eastern and central North America", wildlifeBenefits:["Host plant for monarch caterpillars", "Nectar for butterflies and other pollinators"], imageUrl:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Wild Bergamot", scientificName:"Monarda fistulosa", category:"Perennial", sunlight:"Part Shade", moisture:" متوسط", description:"Lavender-pink blooms attract bees, butterflies, and hummingbirds. Aromatic foliage has a minty fragrance.", matureSize:"2-4 ft tall, 2-3 ft wide", bloomSeason:["Summer", "Early Fall"], nativeRange:"Most of North America east of the Rocky Mountains", wildlifeBenefits:["Nectar for bees, butterflies, and hummingbirds"], imageUrl:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Eastern Redbud", scientificName:"Cercis canadensis", category:"Tree", sunlight:"Part Shade", moisture:"Moist", description:"A small understory tree with striking pink spring flowers and heart-shaped leaves.", matureSize:"20-30 ft tall, 25-35 ft wide", bloomSeason:["Early Spring"], nativeRange:"Eastern and central North America", wildlifeBenefits:["Early-season nectar for bees", "Seeds for birds"], imageUrl:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Little Bluestem", scientificName:"Schizachyrium scoparium", category:"Grass", sunlight:"Full Sun", moisture:"Dry", description:"An upright native grass with blue-green summer foliage and warm copper tones in fall and winter.", matureSize:"2-4 ft tall, 1-2 ft wide", bloomSeason:["Late Summer", "Fall"], nativeRange:"Across much of North America", wildlifeBenefits:["Seeds for birds", "Host plant for skipper butterfly caterpillars"], imageUrl:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Christmas Fern", scientificName:"Polystichum acrostichoides", category:"Fern", sunlight:"Shade", moisture:"Moist", description:"An evergreen woodland fern that adds year-round texture to shaded gardens.", matureSize:"1-2 ft tall, 1-2 ft wide", bloomSeason:[], nativeRange:"Eastern North America", wildlifeBenefits:["Provides year-round ground cover and shelter"], imageUrl:"https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Common Milkweed", scientificName:"Asclepias syriaca", category:"Perennial", sunlight:"Full Sun", moisture:"Moist", description:"A robust native wildflower with fragrant pink flower clusters and broad leaves used by monarch caterpillars.", matureSize:"2-6 ft tall, 2-4 ft wide", bloomSeason:["Early Summer", "Mid-Summer"], nativeRange:"Eastern and central North America", wildlifeBenefits:["Host plant for monarch caterpillars", "Nectar for bees and butterflies"], imageUrl:"https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80" }
];

try {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/native_plant_explorer");
  await Plant.deleteMany({});
  await Plant.insertMany(plants.map(p => ({...p, moisture: p.moisture === " متوسط" ? "Average" : p.moisture})));
  console.log(`Seeded ${plants.length} plants.`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
