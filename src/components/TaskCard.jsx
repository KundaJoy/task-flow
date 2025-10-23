import React, { useContext } from "react";
import { motion } from "framer-motion";
import { TaskContext } from "../context/TaskContext";

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, toggleComplete } = useContext(TaskContext);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow hover:shadow-lg transition-shadow flex flex-col justify-between"
    >
      <div>
        <h3 className="font-semibold text-lg">{task.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{task.category}</p>
        <p
          className={`mt-2 inline-block text-xs font-semibold px-2 py-1 rounded ${
            task.completed
              ? "bg-green-100 text-green-700 dark:bg-green-700 dark:text-white"
              : "bg-yellow-100 text-yellow-700 dark:bg-yellow-700 dark:text-white"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-between mt-4">
        <button
          onClick={() => toggleComplete(task.id)}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600 text-sm"
        >
          Toggle
        </button>
        <button
          onClick={() => onEdit(task)}
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
        >
          Delete
        </button>
      </div>
    </motion.div>
  );
};

export default TaskCard;
