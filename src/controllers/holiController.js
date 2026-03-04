const HoliImage = require("../models/holiModel");
const fs = require("fs");


// Upload Image
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    const newImage = await HoliImage.create({
      title: req.body.title,
      image: `http://localhost:5000/uploads/${req.file.filename}`,
    });

    res.status(201).json({
      success: true,
      data: newImage,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get All Images
exports.getAllImages = async (req, res) => {
  const images = await HoliImage.find().sort({ createdAt: -1 });
  res.json(images);
};


// Delete Image
exports.deleteImage = async (req, res) => {
  const image = await HoliImage.findById(req.params.id);

  if (!image) {
    return res.status(404).json({ message: "Image not found" });
  }

  const fileName = image.image.split("/uploads/")[1];
  fs.unlinkSync(`uploads/${fileName}`);

  await image.deleteOne();

  res.json({ message: "Image deleted successfully" });
};