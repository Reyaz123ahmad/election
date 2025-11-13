const mongoose = require('mongoose');

const candidateUpdateSchema = new mongoose.Schema({
  constituency: { type: String, required: true },
  candidateName: { type: String, required: true },
  party: { type: String, required: true },
  voteLead: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CandidateUpdate', candidateUpdateSchema);
