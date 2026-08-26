import React from 'react';

export default function FilterChips({ activeFilter, onFilterChange }) {
  const filters = ['All', 'Not Started', 'Planned', 'Completed'];
  return (
    <div className="filter-chips">
      {filters.map(filter => (
        <button
          key={filter}
          className={`chip ${activeFilter === filter ? 'active' : ''}`}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
