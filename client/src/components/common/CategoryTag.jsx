import React from 'react';
import { Hash } from 'lucide-react';

const CategoryTag = ({ name, color }) => {
    return (
        <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            padding: '0.2rem 0.5rem',
            borderRadius: '8px',
            background: `${color}15`,
            color: color,
            border: `1px solid ${color}30`
        }}>
            <Hash size={12} strokeWidth={3} />
            <span style={{ fontWeight: 600 }}>{name}</span>
        </div>
    );
};

export default CategoryTag;
