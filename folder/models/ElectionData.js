const mongoose = require('mongoose');

const electionDataSchema = new mongoose.Schema({
  india: { seats: { type: Number, default: 0 } },
  nda: { seats: { type: Number, default: 0 } },
  jansuraj: { seats: { type: Number, default: 0 } },
  aimim: { seats: { type: Number, default: 0 } },
  others: { seats: { type: Number, default: 0 } },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ElectionData', electionDataSchema);
