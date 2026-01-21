import React from 'react';
import './SearchBar.css';

const SearchBar = ({ searchTerm, onSearchChange, filterStatus, onFilterChange }) => {
  return (
    <div className="search-filter-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by title, author, or ISBN..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>
      
      <div className="filter-box">
        <label htmlFor="status-filter" className="filter-label">Status:</label>
        <select
          id="status-filter"
          value={filterStatus}
          onChange={(e) => onFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="available">Available</option>
          <option value="borrowed">Borrowed</option>
        </select>
      </div>
    </div>
  );
};

export default SearchBar;






