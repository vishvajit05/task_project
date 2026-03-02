import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axiosInstance from '../api/axiosInstance';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchTasks = useCallback(async (filters = {}) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axiosInstance.get('/tasks', { params: filters });
            setTasks(response.data.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchCategories = useCallback(async () => {
        try {
            const response = await axiosInstance.get('/categories');
            setCategories(response.data.data);
        } catch (err) {
            console.error('Failed to fetch categories', err);
        }
    }, []);

    const createTask = async (taskData) => {
        try {
            const response = await axiosInstance.post('/tasks', taskData);
            setTasks(prev => [response.data.data, ...prev]);
            return response.data.data;
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create task');
            throw err;
        }
    };

    const updateTask = async (id, updateData) => {
        try {
            const response = await axiosInstance.patch(`/tasks/${id}`, updateData);
            setTasks(prev => prev.map(task => task._id === id ? response.data.data : task));
            return response.data.data;
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update task');
            throw err;
        }
    };

    const deleteTask = async (id) => {
        try {
            await axiosInstance.delete(`/tasks/${id}`);
            setTasks(prev => prev.filter(task => task._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete task');
            throw err;
        }
    };

    const createCategory = async (categoryData) => {
        try {
            const response = await axiosInstance.post('/categories', categoryData);
            setCategories(prev => [...prev, response.data.data]);
            return response.data.data;
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create category');
            throw err;
        }
    };

    const deleteCategory = async (id) => {
        try {
            await axiosInstance.delete(`/categories/${id}`);
            setCategories(prev => prev.filter(cat => cat._id !== id));
            // Refresh tasks because some might have had this category
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete category');
            throw err;
        }
    };

    return (
        <TaskContext.Provider value={{
            tasks,
            categories,
            loading,
            error,
            fetchTasks,
            fetchCategories,
            createTask,
            updateTask,
            deleteTask,
            createCategory,
            deleteCategory,
            setTasks
        }}>
            {children}
        </TaskContext.Provider>
    );
};

export const useTasks = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTasks must be used within a TaskProvider');
    }
    return context;
};
