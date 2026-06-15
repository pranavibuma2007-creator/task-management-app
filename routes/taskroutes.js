const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const tasks =
    await Task.find({ user: req.user });

  res.json(tasks);
});

router.post("/", auth, async (req, res) => {

  const task = await Task.create({
    title: req.body.title,
    description: req.body.description,
    status: req.body.status,
    user: req.user
  });

  res.json(task);
});

router.put("/:id", auth, async (req, res) => {

  const task =
    await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

  res.json(task);
});

router.delete("/:id", auth, async (req, res) => {

  await Task.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Deleted"
  });
});

module.exports = router;