const mongoose = require('mongoose');

const recoveryActionSchema = new mongoose.Schema({
  invoice: { type: mongoose.Schema.Types.ObjectId, ref: 'Invoice', required: true },
  actionType: { type: String, required: true }, // e.g., call, email, letter
  description: { type: String },
  date: { type: Date, default: Date.now },
  agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('RecoveryAction', recoveryActionSchema);