const express = require("express");
const router = express.Router();

const Medicine = require("../models/Medicine");

// GET
router.get("/", async (req, res) => {
  try {
    const medicines =
      await Medicine.find();

    res.json(medicines);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const medicine =
      new Medicine({
        name: req.body.name,
        price: req.body.price,
        quantity:
          req.body.quantity,
        description:
          req.body.description,
        image: req.body.image,
        category:
          req.body.category,
      });

    const savedMedicine =
      await medicine.save();

    res.status(201).json(
      savedMedicine
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const medicine =
      await Medicine.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(medicine);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// DELETE
router.delete(
  "/:id",
  async (req, res) => {
    try {
      await Medicine.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Produkti u fshi me sukses",
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  }
);

module.exports = router;
    