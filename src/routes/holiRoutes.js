const express = require("express");
const router = express.Router();
const upload = require("../middlewares/uploadMiddleware");
const holiController = require("../controllers/holiController");

router.post("/upload", upload.single("image"), holiController.uploadImage);
router.get("/", holiController.getAllImages);
router.delete("/:id", holiController.deleteImage);

module.exports = router;