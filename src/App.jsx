import React from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import { TaskProvider } from "./context/TaskContext";

const App = () => {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
        <Navbar />
        <main className="p-6 max-w-5xl mx-auto">
          <Dashboard />
        </main>
      </div>
    </TaskProvider>
  );
};

export default App;
