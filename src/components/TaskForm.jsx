// src/components/TaskForm.jsx
import React, { useState, useContext, useEffect } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskForm = ({ taskToEdit = null, onClose }) => {
  const { addTask, updateTask } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setCategory(taskToEdit.category);
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (taskToEdit) {
      updateTask(taskToEdit.id, { title, category });
    } else {
      addTask({ title, category });
    }

    setTitle("");
    setCategory("Work");
    onClose(); // Close modal
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <div>
        <label className="block font-semibold mb-1">Task Title</label>
        <input
          type="text"
          className="w-full border rounded-lg p-2 dark:bg-gray-800 dark:border-gray-700"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Category</label>
        <select
          className="w-full border rounded-lg p-2 dark:bg-gray-800 dark:border-gray-700"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Work</option>
          <option>Personal</option>
          <option>Urgent</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        {taskToEdit ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;
