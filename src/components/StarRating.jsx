import React from 'react';

export default function StarRating({ value = 0, onChange, color, size = 20, readonly = false }) {
  return (
    <div className="star-rating" style={{ display: 'inline-flex', gap: '4px' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => !readonly && onChange && onChange(star)}
          style={{
            color: star <= value ? color : 'rgba(255,255,255,0.15)',
            fontSize: `${size}px`,
            cursor: readonly ? 'default' : 'pointer',
            lineHeight: 1
          }}
        >
          {star <= value ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
}
