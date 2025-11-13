const express = require('express');
const {
  getCandidateUpdates,
  addCandidateUpdate,
  getAllCandidateUpdates,
  deleteCandidateUpdates
} = require('../controllers/candidateController');

const router = express.Router();

router.get('/', getCandidateUpdates);
router.post('/', addCandidateUpdate);
router.get('/all', getAllCandidateUpdates);
router.delete('/', deleteCandidateUpdates);

module.exports = router;
