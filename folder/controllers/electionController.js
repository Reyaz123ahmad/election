const ElectionData = require('../models/ElectionData');

// Get election data
exports.getElectionData = async (req, res) => {
  try {
    let data = await ElectionData.findOne();
    if (!data) {
      data = await ElectionData.create({
        india: { seats: 0 }, nda: { seats: 0 },
        jansuraj: { seats: 0 }, aimim: { seats: 0 },
        others: { seats: 0 }
      });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update election data (add to existing)
exports.updateElectionData = async (req, res) => {
  try {
    const updates = req.body;
    const existing = await ElectionData.findOne();

    if (!existing) {
      const newData = await ElectionData.create(updates);
      return res.json(newData);
    }

    // Add new seats to existing
    const updated = {
      india: { seats: existing.india.seats + updates.india.seats },
      nda: { seats: existing.nda.seats + updates.nda.seats },
      jansuraj: { seats: existing.jansuraj.seats + updates.jansuraj.seats },
      aimim: { seats: existing.aimim.seats + updates.aimim.seats },
      others: { seats: existing.others.seats + updates.others.seats },
    };

    const data = await ElectionData.findOneAndUpdate(
      {},
      { $set: updated, $currentDate: { lastUpdated: true } },
      { new: true }
    );

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

