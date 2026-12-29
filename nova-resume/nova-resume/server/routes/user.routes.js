const router = require("express").Router();
const auth = require("../middleware/auth");
const User = require("../models/User");

router.get("/", auth, async (req, res) => res.json(await User.find({ owner: req.user.id })));
router.post("/", auth, async (req, res) =>
  res.status(201).json(await User.create({ ...req.body, owner: req.user.id })));
router.patch("/:id", auth, async (req, res) =>
  res.json(await User.findOneAndUpdate({ _id: req.params.id, owner: req.user.id }, req.body, { new: true })));
router.delete("/:id", auth, async (req, res) => {
  await User.deleteOne({ _id: req.params.id, owner: req.user.id });
  res.status(204).end();
});

module.exports = router;
