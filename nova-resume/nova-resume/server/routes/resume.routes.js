const router = require("express").Router();
const auth = require("../middleware/auth");
const Resume = require("../models/Resume");

router.get("/", auth, async (req, res) => res.json(await Resume.find({ owner: req.user.id })));
router.post("/", auth, async (req, res) =>
  res.status(201).json(await Resume.create({ ...req.body, owner: req.user.id })));
router.patch("/:id", auth, async (req, res) =>
  res.json(await Resume.findOneAndUpdate({ _id: req.params.id, owner: req.user.id }, req.body, { new: true })));
router.delete("/:id", auth, async (req, res) => {
  await Resume.deleteOne({ _id: req.params.id, owner: req.user.id });
  res.status(204).end();
});

module.exports = router;
