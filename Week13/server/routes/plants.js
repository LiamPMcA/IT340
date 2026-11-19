import express from 'express';
import Plant from '../models/plant.js';

const router = express.Router();

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.get('/', async (req, res) => {
  try {
    const searchTerm =
      typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const filter = searchTerm
      ? {
          $or: ['name', 'species', 'description'].map((field) => ({
            [field]: { $regex: escapeRegex(searchTerm), $options: 'i' },
          })),
        }
      : {};
    const plants = await Plant.find(filter);
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id);
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json(plant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const plant = await Plant.create({
      name: req.body.name,
      species: req.body.species,
      description: req.body.description,
    });
    res.status(201).json(plant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedPlant = await Plant.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        species: req.body.species,
        description: req.body.description,
      },
      { new: true, runValidators: true }
    );
    if (!updatedPlant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json(updatedPlant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedPlant = await Plant.findByIdAndDelete(req.params.id);
    if (!deletedPlant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json({ message: 'Plant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;