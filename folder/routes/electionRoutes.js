const express = require('express');
const { getElectionData, updateElectionData } = require('../controllers/electionController');
const router = express.Router();

router.get('/', getElectionData);
router.put('/', updateElectionData);

module.exports = router;
