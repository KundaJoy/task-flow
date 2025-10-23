// src/components/FilterBar.jsx
import React from "react";

const FilterBar = ({ filters, setFilters }) => {
  const handleCategoryChange = (e) => {
    setFilters({ ...filters, category: e.target.value });
  };

  const handleStatusChange = (e) => {
    setFilters({ ...filters, status: e.target.value });
  };

  const handleSearchChange = (e) => {
    setFilters({ ...filters, search: e.target.value });
  };

  return (
    <div className="flex flex-wrap gap-2 items-center mb-4">
      <select
        className="border rounded-lg p-2 dark:bg-gray-800 dark:border-gray-700"
        value={filters.category}
        onChange={handleCategoryChange}
      >
        <option value="">All Categories</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Urgent">Urgent</option>
      </select>

      <select
        className="border rounded-lg p-2 dark:bg-gray-800 dark:border-gray-700"
        value={filters.status}
        onChange={handleStatusChange}
      >
        <option value="">All Statuses</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>

      <input
        type="text"
        placeholder="Search tasks..."
        className="border rounded-lg p-2 flex-1 dark:bg-gray-800 dark:border-gray-700"
        value={filters.search}
        onChange={handleSearchChange}
      />
    </div>
  );
};

export default FilterBar;
