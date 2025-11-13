const CandidateUpdate = require('../models/CandidateUpdate');

// Get candidate updates (last 1 minute)
exports.getCandidateUpdates = async (req, res) => {
  try {
    const oneMinuteAgo = new Date(Date.now() - 60000);
    const updates = await CandidateUpdate.find({ timestamp: { $gte: oneMinuteAgo } })
      .sort({ timestamp: -1 }).limit(10);
    res.json(updates);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Add candidate update
exports.addCandidateUpdate = async (req, res) => {
  try {
    const { constituency, candidateName, party, voteLead } = req.body;
    if (!constituency || !candidateName || !party || voteLead === undefined) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const update = await CandidateUpdate.create({ constituency, candidateName, party, voteLead });
    res.status(201).json(update);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get all candidate updates
exports.getAllCandidateUpdates = async (req, res) => {
  try {
    const updates = await CandidateUpdate.find().sort({ timestamp: -1 });
    res.json(updates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete all candidate updates
exports.deleteCandidateUpdates = async (req, res) => {
  try {
    await CandidateUpdate.deleteMany({});
    res.json({ message: 'All candidate updates deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
