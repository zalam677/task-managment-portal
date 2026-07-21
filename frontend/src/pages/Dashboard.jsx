import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (taskData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        toast.success("Task updated");
      } else {
        await createTask(taskData);
        toast.success("Task added");
      }

      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await deleteTask(id);
      toast.success("Task deleted");
      fetchTasks();
    } catch {
      toast.error("Failed to delete");
    }
  };

  const handleToggle = async (task) => {
    try {
      await updateTask(task._id, {
        ...task,
        completed: !task.completed,
      });

      fetchTasks();
    } catch {
      toast.error("Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-blue-700 text-white shadow">

        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold">
              Task Manager
            </h1>

            <p className="text-blue-100">
              Welcome, {user?.name}
            </p>
          </div>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>

      </header>

      <main className="max-w-5xl mx-auto p-6">

        <TaskForm
          onSubmit={handleSubmit}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        {loading ? (
          <div className="text-center py-10 text-xl">
            Loading...
          </div>
        ) : tasks.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-10 text-center text-gray-500">
            No tasks yet.
          </div>
        ) : (
          <div className="grid gap-5">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onDelete={handleDelete}
                onToggle={handleToggle}
                onEdit={setEditingTask}
              />
            ))}
          </div>
        )}

      </main>

    </div>
  );
}