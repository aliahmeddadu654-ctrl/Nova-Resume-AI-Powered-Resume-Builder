const router = require("express").Router();
const auth = require("../middleware/auth");
const Template = require("../models/Template");

router.get("/", auth, async (req, res) => res.json(await Template.find({ owner: req.user.id })));
router.post("/", auth, async (req, res) =>
  res.status(201).json(await Template.create({ ...req.body, owner: req.user.id })));
router.patch("/:id", auth, async (req, res) =>
  res.json(await Template.findOneAndUpdate({ _id: req.params.id, owner: req.user.id }, req.body, { new: true })));
router.delete("/:id", auth, async (req, res) => {
  await Template.deleteOne({ _id: req.params.id, owner: req.user.id });
  res.status(204).end();
});

module.exports = router;
