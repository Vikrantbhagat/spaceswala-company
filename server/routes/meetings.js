const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { scheduleMeeting, getMeetings, updateMeeting, cancelMeeting } = require('../controllers/meetingController');

router.route('/').get(protect, getMeetings).post(protect, scheduleMeeting);
router.route('/:id').put(protect, updateMeeting).delete(protect, cancelMeeting);

module.exports = router;
