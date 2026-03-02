import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    LogOut,
    LayoutDashboard,
    Hash,
    Calendar,
    CheckCircle2,
    Clock,
    MoreVertical,
    Filter,
    User as UserIcon,
    Trash2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/tasks/TaskCard';
import TaskForm from '../components/tasks/TaskForm';
import PageTransition from '../components/layout/PageTransition';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const {
        tasks,
        categories,
        loading,
        fetchTasks,
        fetchCategories,
        createTask,
        updateTask,
        deleteTask,
        createCategory,
        deleteCategory
    } = useTasks();

    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState(null);
    const [activeFilters, setActiveFilters] = useState({ priority: 'all', dueDate: 'all' });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCatModalOpen, setIsCatModalOpen] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [newCat, setNewCat] = useState({ name: '', color: '#6366f1' });

    useEffect(() => {
        fetchTasks();
        fetchCategories();
    }, [fetchTasks, fetchCategories]);

    const handleCreateTask = async (taskData) => {
        try {
            await createTask(taskData);
            setIsModalOpen(false);
        } catch (err) {
            console.error('Failed to create task', err);
        }
    };

    const handleCreateCategory = async (e) => {
        e.preventDefault();
        try {
            await createCategory(newCat);
            setNewCat({ name: '', color: '#6366f1' });
            setIsCatModalOpen(false);
        } catch (err) {
            console.error('Failed to create category', err);
        }
    };

    const handleUpdateTaskStatus = async (id, newStatus) => {
        try {
            await updateTask(id, { status: newStatus });
        } catch (err) {
            console.error('Failed to update task status', err);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            await deleteTask(id);
        } catch (err) {
            console.error('Failed to delete task', err);
        }
    };

    const handleDeleteCategory = async (id) => {
        if (!window.confirm('Delete this category? Tasks using it will keep other tags but lose this one.')) return;
        try {
            await deleteCategory(id);
            if (activeCategory === id) setActiveCategory(null);
        } catch (err) {
            console.error('Failed to delete category', err);
        }
    };

    const filteredTasks = (tasks || []).filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesCategory = activeCategory ? task.categories.includes(activeCategory) : true;

        const matchesPriority = activeFilters.priority === 'all' ? true : task.priority === activeFilters.priority;

        let matchesDueDate = true;
        if (activeFilters.dueDate !== 'all') {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const taskDate = task.dueDate ? new Date(task.dueDate) : null;

            if (!taskDate) {
                matchesDueDate = false;
            } else {
                taskDate.setHours(0, 0, 0, 0);
                const diffTime = taskDate.getTime() - today.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                if (activeFilters.dueDate === 'today') {
                    matchesDueDate = diffDays === 0;
                } else if (activeFilters.dueDate === 'week') {
                    matchesDueDate = diffDays >= 0 && diffDays <= 7;
                } else if (activeFilters.dueDate === 'overdue') {
                    matchesDueDate = diffDays < 0 && task.status !== 'done';
                }
            }
        }

        return matchesSearch && matchesCategory && matchesPriority && matchesDueDate;
    });

    const activeFilterCount = (activeFilters.priority !== 'all' ? 1 : 0) + (activeFilters.dueDate !== 'all' ? 1 : 0);

    if (loading && tasks.length === 0) return (
        <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-main)' }}>
            <div className="glass" style={{ padding: '2rem', borderRadius: '100px', animation: 'pulse 1.5s infinite' }}>
                <p style={{ letterSpacing: '2px', fontSize: '0.8rem', fontWeight: 'bold' }}>LOADING TASKFLOW</p>
            </div>
        </div>
    );

    return (
        <PageTransition>
            <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-main)' }}>
                {/* 1. SIDEBAR */}
                <aside className="glass" style={{ width: '280px', margin: '1rem', display: 'flex', flexDirection: 'column', padding: '1.5rem', borderRight: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '3rem', paddingLeft: '0.5rem' }}>
                        <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', boxShadow: '0 0 15px var(--primary)' }}></div>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '1px' }}>TASKFLOW</h2>
                    </div>

                    <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <SidebarLink icon={<LayoutDashboard size={18} />} label="All Tasks" active={!activeCategory} onClick={() => setActiveCategory(null)} />

                        <div style={{ marginTop: '2rem', marginBottom: '0.5rem', paddingLeft: '0.5rem', color: 'var(--text-dim)', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px' }}>
                            CATEGORIES
                        </div>
                        {categories.map(cat => (
                            <div key={cat._id} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <SidebarLink
                                    icon={<Hash size={18} color={cat.color} />}
                                    label={cat.name}
                                    active={activeCategory === cat._id}
                                    onClick={() => setActiveCategory(cat._id)}
                                />
                                {activeCategory === cat._id && (
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleDeleteCategory(cat._id); }}
                                        style={{ position: 'absolute', right: '1rem', background: 'none', color: '#ef4444', opacity: 0.6 }}
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                )}
                            </div>
                        ))}
                        <SidebarLink icon={<Plus size={18} />} label="Add Category" color="var(--text-dim)" onClick={() => setIsCatModalOpen(true)} />
                    </nav>

                    <div className="glass" style={{ marginTop: 'auto', padding: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--border-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <UserIcon size={20} />
                        </div>
                        <div style={{ flex: 1, textAlign: 'left', minWidth: 0 }}>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Premium Plan</p>
                        </div>
                        <button onClick={logout} style={{ padding: '0.5rem', color: 'var(--text-dim)' }}>
                            <LogOut size={18} />
                        </button>
                    </div>
                </aside>

                {/* 2. MAIN CONTENT */}
                <main style={{ flex: 1, padding: '2rem 1rem 1rem 0', display: 'flex', flexDirection: 'column', gap: '2rem', overflowX: 'hidden' }}>
                    {/* Header Section */}
                    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem' }}>
                        <div>
                            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Workspace Dashboard</h1>
                            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Efficiency made visual.</p>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div className="glass" style={{ padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Search size={16} color="var(--text-dim)" />
                                <input
                                    type="text"
                                    placeholder="Search tasks..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    style={{ background: 'none', border: 'none', padding: 0, width: '180px', fontSize: '0.9rem', outline: 'none', color: 'white' }}
                                />
                            </div>

                            <div style={{ position: 'relative' }}>
                                <button
                                    onClick={() => setShowFilters(!showFilters)}
                                    className="glass"
                                    style={{
                                        padding: '0.6rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        fontSize: '0.9rem',
                                        color: activeFilterCount > 0 ? 'var(--primary)' : 'white',
                                        border: activeFilterCount > 0 ? '1px solid var(--primary)' : '1px solid var(--border-glass)'
                                    }}
                                >
                                    <Filter size={16} />
                                    Filters
                                    {activeFilterCount > 0 && (
                                        <span style={{ background: 'var(--primary)', color: 'white', fontSize: '0.6rem', padding: '2px 6px', borderRadius: '10px' }}>
                                            {activeFilterCount}
                                        </span>
                                    )}
                                </button>

                                <AnimatePresence>
                                    {showFilters && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="glass"
                                            style={{
                                                position: 'absolute',
                                                top: '110%',
                                                right: 0,
                                                zIndex: 50,
                                                width: '240px',
                                                padding: '1.5rem',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '1.25rem'
                                            }}
                                        >
                                            <div>
                                                <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-dim)', marginBottom: '0.75rem', letterSpacing: '1px' }}>PRIORITY</p>
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                                    {['all', 'low', 'medium', 'high', 'urgent'].map(p => (
                                                        <button
                                                            key={p}
                                                            onClick={() => setActiveFilters({ ...activeFilters, priority: p })}
                                                            style={{
                                                                padding: '0.3rem 0.6rem',
                                                                fontSize: '0.75rem',
                                                                borderRadius: '6px',
                                                                background: activeFilters.priority === p ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                                                                color: activeFilters.priority === p ? 'white' : 'var(--text-dim)',
                                                                textTransform: 'capitalize'
                                                            }}
                                                        >
                                                            {p}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <p style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-dim)', marginBottom: '0.75rem', letterSpacing: '1px' }}>DUE DATE</p>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                                    {[
                                                        { id: 'all', label: 'Anytime' },
                                                        { id: 'today', label: 'Due Today' },
                                                        { id: 'week', label: 'This Week' },
                                                        { id: 'overdue', label: 'Overdue' }
                                                    ].map(d => (
                                                        <button
                                                            key={d.id}
                                                            onClick={() => setActiveFilters({ ...activeFilters, dueDate: d.id })}
                                                            style={{
                                                                padding: '0.5rem',
                                                                fontSize: '0.8rem',
                                                                textAlign: 'left',
                                                                borderRadius: '6px',
                                                                background: activeFilters.dueDate === d.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                                                color: activeFilters.dueDate === d.id ? 'var(--primary)' : 'var(--text-dim)',
                                                                display: 'flex',
                                                                justifyContent: 'space-between',
                                                                alignItems: 'center'
                                                            }}
                                                        >
                                                            {d.label}
                                                            {activeFilters.dueDate === d.id && <CheckCircle2 size={14} />}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => {
                                                    setActiveFilters({ priority: 'all', dueDate: 'all' });
                                                    setShowFilters(false);
                                                }}
                                                style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#ef4444', background: 'none', textAlign: 'center' }}
                                            >
                                                Clear All Filters
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <button className="btn-primary" onClick={() => setIsModalOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.75rem 1.5rem', boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' }}>
                                <Plus size={20} /> New Task
                            </button>
                        </div>
                    </header>

                    {/* Kanban Board */}
                    <div style={{ display: 'flex', gap: '2rem', flex: 1, overflowX: 'auto', padding: '0.5rem 1rem', paddingBottom: '2rem' }}>
                        <KanbanColumn
                            status="Todo"
                            icon={<Clock size={16} />}
                            tasks={filteredTasks.filter(t => t.status === 'todo')}
                            categories={categories}
                            onStatusChange={handleUpdateTaskStatus}
                            onDelete={handleDeleteTask}
                        />
                        <KanbanColumn
                            status="In Progress"
                            icon={<Filter size={16} />}
                            tasks={filteredTasks.filter(t => t.status === 'in_progress')}
                            categories={categories}
                            onStatusChange={handleUpdateTaskStatus}
                            onDelete={handleDeleteTask}
                        />
                        <KanbanColumn
                            status="Done"
                            icon={<CheckCircle2 size={16} />}
                            tasks={filteredTasks.filter(t => t.status === 'done')}
                            categories={categories}
                            onStatusChange={handleUpdateTaskStatus}
                            onDelete={handleDeleteTask}
                        />
                    </div>
                </main>

                {/* Reusable Task Form Modal */}
                <TaskForm
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleCreateTask}
                    categories={categories}
                />

                {/* Category Modal */}
                <AnimatePresence>
                    {isCatModalOpen && (
                        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="glass"
                                style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}
                            >
                                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 800 }}>New Category</h2>
                                <form onSubmit={handleCreateCategory} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    <input
                                        type="text"
                                        placeholder="Category Name"
                                        value={newCat.name}
                                        onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                                        required
                                    />
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Theme Color:</label>
                                        <input
                                            type="color"
                                            value={newCat.color}
                                            onChange={(e) => setNewCat({ ...newCat, color: e.target.value })}
                                            style={{ width: '50px', height: '40px', padding: '2px', cursor: 'pointer', background: 'none', border: 'none' }}
                                        />
                                    </div>
                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                        <button type="submit" className="btn-primary" style={{ flex: 1 }}>Create</button>
                                        <button type="button" onClick={() => setIsCatModalOpen(false)} style={{ flex: 1, background: 'none', border: '1px solid var(--border-glass)', color: 'white' }}>Cancel</button>
                                    </div>
                                </form>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </PageTransition>
    );
};

const SidebarLink = ({ icon, label, active, color, onClick }) => (
    <button
        onClick={onClick}
        aria-current={active ? 'page' : undefined}
        aria-label={`Navigate to ${label}`}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '0.8rem 1rem',
            borderRadius: '12px',
            width: '100%',
            textAlign: 'left',
            background: active ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
            color: active ? 'var(--primary)' : 'var(--text-dim)',
            fontWeight: active ? '600' : '400',
            cursor: 'pointer'
        }}
    >
        <span style={{ color: active ? 'var(--primary)' : (color || 'var(--text-dim)') }} aria-hidden="true">{icon}</span>
        {label}
    </button>
);

const KanbanColumn = ({ status, icon, tasks, categories, onStatusChange, onDelete }) => (
    <div
        style={{ minWidth: '320px', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        role="region"
        aria-label={`${status} column with ${tasks.length} tasks`}
    >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dim)', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <span style={{ color: 'var(--primary)' }} aria-hidden="true">{icon}</span>
                {status} <span style={{ opacity: 0.4 }} aria-hidden="true">•</span> {tasks.length}
            </div>
            <button aria-label="Column Actions" style={{ background: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}>
                <MoreVertical size={16} />
            </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', minHeight: '200px' }}>
            <AnimatePresence>
                {(tasks || []).map(task => (
                    <TaskCard
                        key={task._id}
                        task={task}
                        categories={categories}
                        onStatusChange={onStatusChange}
                        onDelete={onDelete}
                    />
                ))}
            </AnimatePresence>
            {(tasks || []).length === 0 && (
                <div className="glass" style={{ background: 'none', border: '2px dashed var(--border-glass)', borderRadius: 'var(--radius-xl)', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                    No tasks in {status}
                </div>
            )}
        </div>
    </div>
);

export default Dashboard;
