import React, { useState, useContext, useMemo } from "react";
import FilterBar from "../components/FilterBar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { TaskContext } from "../context/TaskContext";

const Dashboard = () => {
  const { tasks } = useContext(TaskContext);
  const [showForm, setShowForm] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  // Filters state
  const [filters, setFilters] = useState({
    category: "",
    status: "",
    search: "",
  });

  const openForm = (task = null) => {
    setTaskToEdit(task);
    setShowForm(true);
  };

  const closeForm = () => {
    setTaskToEdit(null);
    setShowForm(false);
  };

  // Apply filters using useMemo for performance
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const categoryMatch = filters.category
        ? task.category === filters.category
        : true;

      const statusMatch =
        filters.status === "completed"
          ? task.completed
          : filters.status === "pending"
          ? !task.completed
          : true;

      const searchMatch = task.title
        .toLowerCase()
        .includes(filters.search.toLowerCase());

      return categoryMatch && statusMatch && searchMatch;
    });
  }, [tasks, filters]);

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">My Tasks</h2>
        <button
          onClick={() => openForm()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          + Add Task
        </button>
      </div>

      {/* Filters */}
      <FilterBar filters={filters} setFilters={setFilters} />

      {/* Tasks Grid */}
      <div className="grid gap-4 mt-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTasks.map((task) => (
          <TaskCard key={task.id} task={task} onEdit={openForm} />
        ))}
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-md shadow-lg">
            <TaskForm taskToEdit={taskToEdit} onClose={closeForm} />
            <button
              onClick={closeForm}
              className="mt-4 text-gray-500 dark:text-gray-300 hover:underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
