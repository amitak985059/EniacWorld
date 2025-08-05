import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Rating,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  CheckCircle as CheckIcon,
  RadioButtonUnchecked as UncheckIcon,
  Star as StarIcon
} from '@mui/icons-material';
import axios from 'axios';
import TaskForm from './TaskForm';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [searchTerm, setSearchTerm] = useState('');
  const [editTask, setEditTask] = useState(null);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [ratingDialog, setRatingDialog] = useState({ open: false, taskId: null });

  useEffect(() => {
    fetchTasks();
  }, [filter, sortBy]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (filter !== 'all') {
        params.append('completed', filter === 'completed' ? 'true' : 'false');
      }
      
      params.append('sortBy', sortBy);
      params.append('sortOrder', 'desc');

      const response = await axios.get(`http://localhost:5000/api/tasks?${params}`);
      setTasks(response.data);
    } catch (error) {
      setError('Failed to fetch tasks');
      console.error('Fetch tasks error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${taskId}`);
      setTasks(tasks.filter(task => task._id !== taskId));
    } catch (error) {
      setError('Failed to delete task');
    }
  };

  const handleToggleComplete = async (taskId) => {
    try {
      const response = await axios.patch(`http://localhost:5000/api/tasks/${taskId}/toggle`);
      setTasks(tasks.map(task => 
        task._id === taskId ? response.data : task
      ));
    } catch (error) {
      setError('Failed to update task');
    }
  };

  const handleEdit = (task) => {
    setEditTask(task);
    setOpenEditDialog(true);
  };

  const handleEditSave = async (updatedTask) => {
    try {
      const response = await axios.put(`http://localhost:5000/api/tasks/${updatedTask._id}`, updatedTask);
      setTasks(tasks.map(task => 
        task._id === updatedTask._id ? response.data : task
      ));
      setOpenEditDialog(false);
      setEditTask(null);
    } catch (error) {
      setError('Failed to update task');
    }
  };

  const handleRate = async (taskId, rating) => {
    try {
      const response = await axios.post(`http://localhost:5000/api/tasks/${taskId}/rate`, { rating });
      setTasks(tasks.map(task => 
        task._id === taskId ? response.data : task
      ));
      setRatingDialog({ open: false, taskId: null });
    } catch (error) {
      setError('Failed to rate task');
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Search tasks"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel>Filter</InputLabel>
            <Select
              value={filter}
              label="Filter"
              onChange={(e) => setFilter(e.target.value)}
            >
              <MenuItem value="all">All Tasks</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel>Sort By</InputLabel>
            <Select
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="createdAt">Date Created</MenuItem>
              <MenuItem value="dueDate">Due Date</MenuItem>
              <MenuItem value="priority">Priority</MenuItem>
              <MenuItem value="title">Title</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        {filteredTasks.map((task) => (
          <Grid item xs={12} md={6} lg={4} key={task._id}>
            <Card 
              sx={{ 
                height: '100%',
                opacity: task.completed ? 0.7 : 1,
                textDecoration: task.completed ? 'line-through' : 'none'
              }}
            >
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
                  <Typography variant="h6" component="h3" sx={{ flexGrow: 1 }}>
                    {task.title}
                  </Typography>
                  <Chip 
                    label={task.priority} 
                    color={getPriorityColor(task.priority)}
                    size="small"
                  />
                </Box>
                
                {task.description && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {task.description}
                  </Typography>
                )}

                {task.dueDate && (
                  <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </Typography>
                )}

                {task.rating && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <StarIcon sx={{ color: 'gold', fontSize: 16, mr: 0.5 }} />
                    <Typography variant="caption">{task.rating}/5</Typography>
                  </Box>
                )}

                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => handleToggleComplete(task._id)}
                      color={task.completed ? 'success' : 'default'}
                    >
                      {task.completed ? <CheckIcon /> : <UncheckIcon />}
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleEdit(task)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => setRatingDialog({ open: true, taskId: task._id })}
                    >
                      <StarIcon />
                    </IconButton>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(task._id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredTasks.length === 0 && (
        <Box textAlign="center" py={4}>
          <Typography variant="h6" color="text.secondary">
            No tasks found
          </Typography>
        </Box>
      )}

      {/* Edit Dialog */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Task</DialogTitle>
        <DialogContent>
          <TaskForm 
            task={editTask} 
            onSave={handleEditSave}
            onCancel={() => setOpenEditDialog(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Rating Dialog */}
      <Dialog open={ratingDialog.open} onClose={() => setRatingDialog({ open: false, taskId: null })}>
        <DialogTitle>Rate Task</DialogTitle>
        <DialogContent>
          <Box display="flex" justifyContent="center" py={2}>
            <Rating
              value={0}
              onChange={(event, newValue) => {
                if (newValue) {
                  handleRate(ratingDialog.taskId, newValue);
                }
              }}
              size="large"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRatingDialog({ open: false, taskId: null })}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TaskList; 