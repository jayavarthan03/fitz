import Task from '../models/Task.js';

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title || !dueDate) {
      res.status(400);
      throw new Error('Title and Due Date are required fields');
    }

    const task = await Task.create({
      title,
      description,
      priority: priority || 'Medium',
      dueDate,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all user tasks (with search, filter, sort)
// @route   GET /api/tasks
// @access  Private
export const getTasks = async (req, res, next) => {
  try {
    const { search, priority, status, sort } = req.query;

    // Base query: only tasks created by active user
    const query = { createdBy: req.user._id };

    // Apply search filter (case-insensitive in title or description)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Apply priority filter
    if (priority && priority !== 'All') {
      query.priority = priority;
    }

    // Apply completion status filter
    if (status && status !== 'All') {
      query.completed = status === 'Completed';
    }

    // Determine sorting options
    let sortOptions = { createdAt: -1 }; // Default: Newest first
    if (sort === 'dueDateAsc') {
      sortOptions = { dueDate: 1 }; // Due date soonest first
    } else if (sort === 'dueDateDesc') {
      sortOptions = { dueDate: -1 }; // Due date furthest first
    } else if (sort === 'oldest') {
      sortOptions = { createdAt: 1 }; // Oldest first
    }

    const tasks = await Task.find(query).sort(sortOptions);

    res.json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update task details or status
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate, completed } = req.body;

    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    // Check ownership
    if (task.createdBy.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('User not authorized to update this task');
    }

    // Update fields if provided
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate;
    if (completed !== undefined) task.completed = completed;

    const updatedTask = await task.save();

    res.json({
      success: true,
      task: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    // Check ownership
    if (task.createdBy.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('User not authorized to delete this task');
    }

    await task.deleteOne();

    res.json({
      success: true,
      message: 'Task successfully removed',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard metrics & statistical breakdown
// @route   GET /api/tasks/stats
// @access  Private
export const getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Perform database aggregations for dashboard metrics
    const stats = await Task.aggregate([
      { $match: { createdBy: userId } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          completed: { $sum: { $cond: [{ $eq: ['$completed', true] }, 1, 0] } },
          pending: { $sum: { $cond: [{ $eq: ['$completed', false] }, 1, 0] } },
          highPriority: { $sum: { $cond: [{ $eq: ['$priority', 'High'] }, 1, 0] } },
          mediumPriority: { $sum: { $cond: [{ $eq: ['$priority', 'Medium'] }, 1, 0] } },
          lowPriority: { $sum: { $cond: [{ $eq: ['$priority', 'Low'] }, 1, 0] } },
        },
      },
    ]);

    // Format stats output
    const defaultStats = {
      total: 0,
      completed: 0,
      pending: 0,
      highPriority: 0,
      mediumPriority: 0,
      lowPriority: 0,
      progress: 0,
    };

    if (stats.length > 0) {
      const s = stats[0];
      defaultStats.total = s.total;
      defaultStats.completed = s.completed;
      defaultStats.pending = s.pending;
      defaultStats.highPriority = s.highPriority;
      defaultStats.mediumPriority = s.mediumPriority;
      defaultStats.lowPriority = s.lowPriority;
      defaultStats.progress = s.total > 0 ? Math.round((s.completed / s.total) * 100) : 0;
    }

    // Get a monthly/weekly history or completion trends if desired
    // For visual priority breakdown in recharts:
    const chartData = [
      { name: 'High', value: defaultStats.highPriority },
      { name: 'Medium', value: defaultStats.mediumPriority },
      { name: 'Low', value: defaultStats.lowPriority },
    ];

    res.json({
      success: true,
      stats: defaultStats,
      chartData,
    });
  } catch (error) {
    next(error);
  }
};
