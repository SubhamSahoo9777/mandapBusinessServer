const Mandap = require('../models/Mandap');

exports.getMandaps = async (req, res) => {
  try {
    const mandaps = await Mandap.find({});
    res.json(mandaps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMandapById = async (req, res) => {
  try {
    const mandap = await Mandap.findById(req.params.id);
    if (mandap) res.json(mandap);
    else res.status(404).json({ message: 'Mandap not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createMandap = async (req, res) => {
  const { name, location, description, pricePerDay, images, amenities } = req.body;
  try {
    const mandap = new Mandap({ name, location, description, pricePerDay, images, amenities });
    const createdMandap = await mandap.save();
    res.status(201).json(createdMandap);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateMandap = async (req, res) => {
  try {
    const mandap = await Mandap.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(mandap);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteMandap = async (req, res) => {
  try {
    const mandap = await Mandap.findById(req.params.id);
    if (mandap) {
      await Mandap.deleteOne({ _id: req.params.id });
      res.json({ message: 'Mandap removed' });
    } else {
      res.status(404).json({ message: 'Mandap not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
