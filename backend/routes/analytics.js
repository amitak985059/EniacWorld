const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');

const router = express.Router();

// Get task statistics with aggregation
router.get('/stats', auth, async (req, res) => {
  try {
    const stats = await Task.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          totalTasks: { $sum: 1 },
          completedTasks: { $sum: { $cond: ['$completed', 1, 0] } },
          pendingTasks: { $sum: { $cond: ['$completed', 0, 1] } },
          averageRating: { $avg: '$rating' },
          highPriorityTasks: { $sum: { $cond: [{ $eq: ['$priority', 'high'] }, 1, 0] } },
          mediumPriorityTasks: { $sum: { $cond: [{ $eq: ['$priority', 'medium'] }, 1, 0] } },
          lowPriorityTasks: { $sum: { $cond: [{ $eq: ['$priority', 'low'] }, 1, 0] } }
        }
      },
      {
        $project: {
          _id: 0,
          totalTasks: 1,
          completedTasks: 1,
          pendingTasks: 1,
          completionRate: {
            $multiply: [
              { $divide: ['$completedTasks', '$totalTasks'] },
              100
            ]
          },
          averageRating: { $round: ['$averageRating', 2] },
          highPriorityTasks: 1,
          mediumPriorityTasks: 1,
          lowPriorityTasks: 1
        }
      }
    ]);

    res.json(stats[0] || {
      totalTasks: 0,
      completedTasks: 0,
      pendingTasks: 0,
      completionRate: 0,
      averageRating: 0,
      highPriorityTasks: 0,
      mediumPriorityTasks: 0,
      lowPriorityTasks: 0
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ message: 'Error fetching statistics' });
  }
});

// Get tasks by priority with aggregation
router.get('/priority-distribution', auth, async (req, res) => {
  try {
    const distribution = await Task.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 },
          completedCount: { $sum: { $cond: ['$completed', 1, 0] } }
        }
      },
      {
        $project: {
          priority: '$_id',
          count: 1,
          completedCount: 1,
          pendingCount: { $subtract: ['$count', '$completedCount'] }
        }
      },
      { $sort: { priority: 1 } }
    ]);

    res.json(distribution);
  } catch (error) {
    console.error('Priority distribution error:', error);
    res.status(500).json({ message: 'Error fetching priority distribution' });
  }
});

// Get monthly task completion trends
router.get('/monthly-trends', auth, async (req, res) => {
  try {
    const trends = await Task.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          totalTasks: { $sum: 1 },
          completedTasks: { $sum: { $cond: ['$completed', 1, 0] } }
        }
      },
      {
        $project: {
          _id: 0,
          year: '$_id.year',
          month: '$_id.month',
          totalTasks: 1,
          completedTasks: 1,
          completionRate: {
            $multiply: [
              { $divide: ['$completedTasks', '$totalTasks'] },
              100
            ]
          }
        }
      },
      { $sort: { year: 1, month: 1 } }
    ]);

    res.json(trends);
  } catch (error) {
    console.error('Monthly trends error:', error);
    res.status(500).json({ message: 'Error fetching monthly trends' });
  }
});

// Get top rated tasks
router.get('/top-rated', auth, async (req, res) => {
  try {
    const topRated = await Task.aggregate([
      { $match: { user: req.user._id, rating: { $exists: true, $ne: null } } },
      { $sort: { rating: -1 } },
      { $limit: 5 },
      {
        $project: {
          _id: 1,
          title: 1,
          rating: 1,
          priority: 1,
          completed: 1,
          createdAt: 1
        }
      }
    ]);

    res.json(topRated);
  } catch (error) {
    console.error('Top rated error:', error);
    res.status(500).json({ message: 'Error fetching top rated tasks' });
  }
});

// Get overdue tasks
router.get('/overdue', auth, async (req, res) => {
  try {
    const overdue = await Task.aggregate([
      {
        $match: {
          user: req.user._id,
          dueDate: { $exists: true, $ne: null },
          dueDate: { $lt: new Date() },
          completed: false
        }
      },
      {
        $project: {
          _id: 1,
          title: 1,
          dueDate: 1,
          priority: 1,
          daysOverdue: {
            $floor: {
              $divide: [
                { $subtract: [new Date(), '$dueDate'] },
                1000 * 60 * 60 * 24
              ]
            }
          }
        }
      },
      { $sort: { daysOverdue: -1 } }
    ]);

    res.json(overdue);
  } catch (error) {
    console.error('Overdue tasks error:', error);
    res.status(500).json({ message: 'Error fetching overdue tasks' });
  }
});

module.exports = router; 