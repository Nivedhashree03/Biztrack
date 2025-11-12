const Milestone = require('../models/Milestone');

exports.getMilestones = async (req, res) => {
  try {
    const milestones = await Milestone.find().sort({ deadline: 1 });
    res.json(milestones);
  } catch(err){ res.status(500).json({ error: err.message }) }
};

exports.addMilestone = async (req, res) => {
  try {
    const milestone = new Milestone(req.body);
    await milestone.save();
    res.json(milestone);
  } catch(err){ res.status(500).json({ error: err.message }) }
};
