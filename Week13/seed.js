import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Plant from './server/models/plant.js';

dotenv.config();

const plants = [
  {
    name: 'Monstera',
    species: 'Monstera deliciosa',
    category: 'Houseplant',
    description: 'A tropical plant with large, split leaves.',
  },
  {
    name: 'Snake Plant',
    species: 'Dracaena trifasciata',
    category: 'Houseplant',
    description: 'A hardy plant with upright, sword-shaped leaves.',
  },
  {
    name: 'Golden Pothos',
    species: 'Epipremnum aureum',
    category: 'Houseplant',
    description: 'A trailing vine that grows well indoors.',
  },
];

try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/plantDB');
    await Plant.deleteMany({});
    await Plant.insertMany(plants);
    console.log('Database seeded successfully!');
} catch (error) {
    console.error('Error seeding database:', error);
    process.exitCode = 1;
}finally {
    await mongoose.disconnect();
}