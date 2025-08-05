import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Tabs,
  Tab,
  CircularProgress
} from '@mui/material';
import TaskList from './tasks/TaskList';
import TaskForm from './tasks/TaskForm';
import Analytics from './analytics/Analytics';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshTasks, setRefreshTasks] = useState(0);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>
      
      <Paper sx={{ width: '100%', mb: 2 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          aria-label="dashboard tabs"
        >
          <Tab label="Tasks" />
          <Tab label="Add Task" />
          <Tab label="Analytics" />
        </Tabs>
      </Paper>

      {activeTab === 0 && (
        <TaskList key={refreshTasks} />
      )}
      
      {activeTab === 1 && (
        <TaskForm onTaskCreated={() => {
          setActiveTab(0);
          setRefreshTasks(prev => prev + 1);
        }} />
      )}
      
      {activeTab === 2 && (
        <Analytics />
      )}
    </Container>
  );
};

export default Dashboard; 