import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, AlertCircle, Hash, ChevronDown } from 'lucide-react';

const TaskForm = ({ isOpen, onClose, onSubmit, categories = [], initialData = null }) => {
    const [formData, setFormData] = useState(initialData || {
        title: '',
        description: '',
        status: 'todo',
        priority: 'medium',
        dueDate: '',
        categories: []
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleToggleCategory = (catId) => {
        setFormData(prev => ({
            ...prev,
            categories: prev.categories.includes(catId)
                ? prev.categories.filter(id => id !== catId)
                : [...prev.categories, catId]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title.trim()) {
            setError('Task title is required.');
            return;
        }

        setLoading(true);
        try {
            await onSubmit(formData);
            onClose();
        } catch (err) {
            setError('Failed to save task. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div
                    style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="task-form-title"
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)' }}
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="glass"
                        style={{
                            position: 'relative',
                            width: '100%',
                            maxWidth: '540px',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            padding: '2.5rem',
                            zIndex: 110,
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2 id="task-form-title" style={{ fontSize: '1.8rem', fontWeight: 800 }}>{initialData ? 'Edit Task' : 'New Task'}</h2>
                            <button
                                onClick={onClose}
                                aria-label="Close Modal"
                                style={{ background: 'none', color: 'var(--text-dim)', padding: '0.5rem', cursor: 'pointer' }}
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {error && (
                            <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                                <AlertCircle size={16} /> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="task-title" style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 'bold' }}>TASK TITLE</label>
                                <input
                                    id="task-title"
                                    type="text"
                                    name="title"
                                    placeholder="What needs to be done?"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    required
                                    autoFocus
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="task-desc" style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 'bold' }}>DESCRIPTION (OPTIONAL)</label>
                                <textarea
                                    id="task-desc"
                                    name="description"
                                    placeholder="Provide more details about this task..."
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid var(--border-glass)',
                                        padding: '0.75rem',
                                        borderRadius: '0.5rem',
                                        color: 'white',
                                        resize: 'none',
                                        outline: 'none'
                                    }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 'bold' }}>PRIORITY</label>
                                    <select
                                        name="priority"
                                        value={formData.priority}
                                        onChange={handleInputChange}
                                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', padding: '0.75rem', borderRadius: '0.5rem', color: 'white', outline: 'none' }}
                                    >
                                        <option value="low">Low Priority</option>
                                        <option value="medium">Medium Priority</option>
                                        <option value="high">High Priority</option>
                                        <option value="urgent">Urgent</option>
                                    </select>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 'bold' }}>DUE DATE</label>
                                    <div style={{ position: 'relative' }}>
                                        <input
                                            type="date"
                                            name="dueDate"
                                            value={formData.dueDate ? formData.dueDate.split('T')[0] : ''}
                                            onChange={handleInputChange}
                                            style={{ paddingLeft: '2.5rem' }}
                                        />
                                        <Calendar size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: 'bold' }}>TAGS (CATEGORIES)</label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {categories.map(cat => (
                                        <button
                                            key={cat._id}
                                            type="button"
                                            onClick={() => handleToggleCategory(cat._id)}
                                            style={{
                                                padding: '0.4rem 0.8rem',
                                                borderRadius: '20px',
                                                fontSize: '0.75rem',
                                                fontWeight: 600,
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                background: formData.categories.includes(cat._id) ? `${cat.color}30` : 'rgba(255,255,255,0.05)',
                                                border: `1px solid ${formData.categories.includes(cat._id) ? cat.color : 'transparent'}`,
                                                color: formData.categories.includes(cat._id) ? 'white' : 'var(--text-dim)'
                                            }}
                                        >
                                            <Hash size={12} strokeWidth={3} style={{ color: cat.color }} />
                                            {cat.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary"
                                    style={{ flex: 1, height: '3.2rem', fontSize: '1rem', opacity: loading ? 0.7 : 1 }}
                                >
                                    {loading ? 'Saving...' : initialData ? 'Update Task' : 'Create Task'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default TaskForm;
