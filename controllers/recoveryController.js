const RecoveryAction = require('../models/RecoveryAction');

exports.createAction = async (req, res) => {
  try {
    const action = new RecoveryAction({ ...req.body, agent: req.user._id });
    await action.save();
    res.status(201).json(action);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getActions = async (req, res) => {
  try {
    const actions = await RecoveryAction.find().populate('invoice').populate('agent');
    res.json(actions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAction = async (req, res) => {
  try {
    const action = await RecoveryAction.findById(req.params.id).populate('invoice').populate('agent');
    if (!action) return res.status(404).json({ message: 'Action not found' });
    res.json(action);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAction = async (req, res) => {
  try {
    const action = await RecoveryAction.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!action) return res.status(404).json({ message: 'Action not found' });
    res.json(action);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteAction = async (req, res) => {
  try {
    const action = await RecoveryAction.findByIdAndDelete(req.params.id);
    if (!action) return res.status(404).json({ message: 'Action not found' });
    res.json({ message: 'Action deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
