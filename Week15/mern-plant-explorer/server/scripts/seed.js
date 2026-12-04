import mongoose from "mongoose";
import dotenv from "dotenv";
import Plant from "../models/Plant.js";

dotenv.config();
const plants = [
  { commonName:"Purple Coneflower", scientificName:"Echinacea purpurea", category:"Perennial", sunlight:"Full Sun", moisture:"Dry", description:"A hardy prairie flower with purple petals and a prominent copper-colored center. Attracts bees and butterflies.", imageUrl:"https://images.unsplash.com/photo-1597848212624-e6cnty9f7d5c?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Black-Eyed Susan", scientificName:"Rudbeckia hirta", category:"Perennial", sunlight:"Full Sun", moisture:" متوسط", description:"Bright golden-yellow flowers with dark centers. A cheerful, pollinator-friendly native that tolerates many garden conditions.", imageUrl:"https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Butterfly Milkweed", scientificName:"Asclepias tuberosa", category:"Perennial", sunlight:"Full Sun", moisture:"Dry", description:"Clusters of vivid orange flowers provide an important nectar source and host plant for monarch butterflies.", imageUrl:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Wild Bergamot", scientificName:"Monarda fistulosa", category:"Perennial", sunlight:"Part Shade", moisture:" متوسط", description:"Lavender-pink blooms attract bees, butterflies, and hummingbirds. Aromatic foliage has a minty fragrance.", imageUrl:"https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Eastern Redbud", scientificName:"Cercis canadensis", category:"Tree", sunlight:"Part Shade", moisture:"Moist", description:"A small understory tree with striking pink spring flowers and heart-shaped leaves.", imageUrl:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Little Bluestem", scientificName:"Schizachyrium scoparium", category:"Grass", sunlight:"Full Sun", moisture:"Dry", description:"An upright native grass with blue-green summer foliage and warm copper tones in fall and winter.", imageUrl:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Christmas Fern", scientificName:"Polystichum acrostichoides", category:"Fern", sunlight:"Shade", moisture:"Moist", description:"An evergreen woodland fern that adds year-round texture to shaded gardens.", imageUrl:"https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=900&q=80" },
  { commonName:"Common Milkweed", scientificName:"Asclepias syriaca", category:"Perennial", sunlight:"Full Sun", moisture:"Moist", description:"A robust native wildflower with fragrant pink flower clusters and broad leaves used by monarch caterpillars.", imageUrl:"https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80" }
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
