export default function TaskCard({
  task,
  onDelete,
  onToggle,
  onEdit,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div className="flex-1">

          <h2
            className={`text-xl font-semibold ${
              task.completed
                ? "line-through text-gray-400"
                : "text-gray-800"
            }`}
          >
            {task.title}
          </h2>

          {task.description && (
            <p className="text-gray-600 mt-2">
              {task.description}
            </p>
          )}

        </div>

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          className="w-5 h-5"
        />
      </div>

      <div className="flex gap-3 mt-5">
        <button
          onClick={() => onEdit(task)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}