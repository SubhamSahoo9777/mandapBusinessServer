const express = require('express');
const router = express.Router();
const { getMandaps, getMandapById, createMandap, updateMandap, deleteMandap } = require('../controllers/mandapController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getMandaps);
router.get('/:id', getMandapById);
router.post('/', protect, admin, createMandap);
router.put('/:id', protect, admin, updateMandap);
router.delete('/:id', protect, admin, deleteMandap);

module.exports = router;
