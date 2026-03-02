import React from 'react';

const PriorityBadge = ({ priority }) => {
    const getStyles = (p) => {
        switch (p) {
            case 'urgent': return { color: 'var(--accent-urgent)', bg: 'rgba(239, 68, 68, 0.15)' };
            case 'high': return { color: 'var(--accent-high)', bg: 'rgba(249, 115, 22, 0.15)' };
            case 'medium': return { color: 'var(--accent-medium)', bg: 'rgba(234, 179, 8, 0.15)' };
            default: return { color: 'var(--accent-low)', bg: 'rgba(59, 130, 246, 0.15)' };
        }
    };

    const { color, bg } = getStyles(priority);

    return (
        <span style={{
            fontSize: '0.7rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            color,
            background: bg,
            padding: '0.2rem 0.6rem',
            borderRadius: '4px',
            letterSpacing: '0.5px',
            display: 'inline-block'
        }}>
            {priority}
        </span>
    );
};

export default PriorityBadge;
