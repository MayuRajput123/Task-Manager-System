import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // All your functions (useEffect, handleAddTask, handleDeleteTask, handleToggleComplete)
  // remain exactly the same. I've omitted them here for brevity, but they should be in your file.
  
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/tasks');
        setTasks(response.data);
      } catch (error) {
        console.error("There was an error fetching the tasks:", error);
      }
    };
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    try {
      const response = await axios.post('http://localhost:5000/api/tasks', {
        title: newTaskTitle,
      });
      setTasks([response.data, ...tasks]);
      setNewTaskTitle('');
    } catch (error) {
      console.error("There was an error adding the task:", error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error("There was an error deleting the task:", error);
    }
  };

  const handleToggleComplete = async (id, currentStatus) => {
    try {
      const response = await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        completed: !currentStatus,
      });
      setTasks(
        tasks.map(task =>
          task._id === id ? response.data : task
        )
      );
    } catch (error) {
      console.error("There was an error updating the task:", error);
    }
  };


  // Filter tasks into pending and completed lists
  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className="App">
      <header>
        <h1>Task Manager</h1>
      </header>
      <main>
        <form onSubmit={handleAddTask}>
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        {/* Pending Tasks Section */}
        <div className="task-container">
          <h3>Pending</h3>
          <ul className="task-list">
            {pendingTasks.map(task => (
              <li key={task._id}>
                <span
                  className={task.completed ? 'completed' : ''}
                  onClick={() => handleToggleComplete(task._id, task.completed)}
                >
                  {task.title}
                </span>
                <button onClick={() => handleDeleteTask(task._id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Completed Tasks Section */}
        <div className="task-container">
          <h3>Completed</h3>
          <ul className="task-list">
            {completedTasks.map(task => (
              <li key={task._id}>
                <span
                  className={task.completed ? 'completed' : ''}
                  onClick={() => handleToggleComplete(task._id, task.completed)}
                >
                  {task.title}
                </span>
                <button onClick={() => handleDeleteTask(task._id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;