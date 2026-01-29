/**
 * ACTIVITY ROUTES
 */

const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');
const { protect } = require('../middleware/auth');

// Все routes требуют токен
router.post('/', protect, activityController.createActivity);
router.get('/', protect, activityController.getAllActivities);
router.get('/:date', protect, activityController.getActivitiesByDate);
router.get('/single/:id', protect, activityController.getActivityById);
router.put('/:id', protect, activityController.updateActivity);
router.delete('/:id', protect, activityController.deleteActivity);

module.exports = router;
