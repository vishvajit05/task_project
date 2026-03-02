import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreVertical, ToggleLeft as Toggle } from 'lucide-react';

const StatusDropdown = ({ currentStatus, onStatusChange, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);

    const statuses = [
        { value: 'todo', label: 'Todo', color: 'var(--accent-low)' },
        { value: 'in_progress', label: 'In Progress', color: 'var(--accent-medium)' },
        { value: 'done', label: 'Done', color: 'var(--accent-high)' },
        { value: 'archived', label: 'Archive', color: 'var(--accent-urgent)' }
    ];

    return (
        <div style={{ position: 'relative' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-haspopup="true"
                aria-expanded={isOpen}
                aria-label="Task Actions"
                style={{ background: 'none', color: 'var(--text-dim)', padding: '0.2rem', cursor: 'pointer' }}
            >
                <MoreVertical size={16} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div
                            onClick={() => setIsOpen(false)}
                            style={{ position: 'fixed', inset: 0, zIndex: 50 }}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 5 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 5 }}
                            role="menu"
                            aria-label="Status options"
                            className="glass"
                            style={{
                                position: 'absolute',
                                top: '100%',
                                right: 0,
                                zIndex: 60,
                                width: '160px',
                                padding: '0.5rem',
                                marginTop: '0.5rem'
                            }}
                        >
                            {statuses.filter(s => s.value !== currentStatus).map((status) => (
                                <button
                                    key={status.value}
                                    role="menuitem"
                                    onClick={() => {
                                        onStatusChange(status.value);
                                        setIsOpen(false);
                                    }}
                                    style={{
                                        width: '100%',
                                        padding: '0.6rem 0.75rem',
                                        textAlign: 'left',
                                        fontSize: '0.85rem',
                                        color: 'var(--text-dim)',
                                        background: 'none',
                                        borderRadius: '8px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px'
                                    }}
                                    onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                    onMouseLeave={(e) => e.target.style.background = 'none'}
                                >
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: status.color }} />
                                    {status.label}
                                </button>
                            ))}

                            <div style={{ height: '1px', background: 'var(--border-glass)', margin: '0.4rem 0' }} />

                            <button
                                onClick={() => {
                                    onDelete();
                                    setIsOpen(false);
                                }}
                                style={{
                                    width: '100%',
                                    padding: '0.6rem 0.75rem',
                                    textAlign: 'left',
                                    fontSize: '0.85rem',
                                    color: '#ef4444',
                                    background: 'none',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px'
                                }}
                            >
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
                                Delete Task
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default StatusDropdown;
