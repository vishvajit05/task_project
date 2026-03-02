import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Filter, AlertCircle } from 'lucide-react';
import PriorityBadge from '../common/PriorityBadge';
import StatusDropdown from '../common/StatusDropdown';
import CategoryTag from '../common/CategoryTag';

const TaskCard = ({ task, onStatusChange, onDelete, categories = [] }) => {
    const taskCategories = categories.filter(cat => task.categories.includes(cat._id));

    return (
        <motion.div
            layout
            role="article"
            aria-label={`Task: ${task.title}`}
            tabIndex="0"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ translateY: -4 }}
            className="glass"
            style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', outline: 'none' }}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    // Logic to open task detail could go here
                }
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <PriorityBadge priority={task.priority} />
                <StatusDropdown
                    currentStatus={task.status}
                    onStatusChange={(status) => onStatusChange(task._id, status)}
                    onDelete={() => onDelete(task._id)}
                />
            </div>

            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.4 }}>{task.title}</h4>

            {task.description && (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.6 }}>
                    {task.description}
                </p>
            )}

            {taskCategories.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '0.2rem 0' }}>
                    {taskCategories.map(cat => (
                        <CategoryTag key={cat._id} name={cat.name} color={cat.color} />
                    ))}
                </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                    <Calendar size={14} />
                    <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No Deadline'}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {task.subtasks?.length > 0 && (
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '600' }}>
                            {task.subtasks.filter(s => s.isCompleted).length}/{task.subtasks.length} subtasks
                        </span>
                    )}
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800 }}>
                        {task.title.charAt(0).toUpperCase()}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TaskCard;
