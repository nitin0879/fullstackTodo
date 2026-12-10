import { Link } from "react-router-dom";

function TodoItems({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-center justify-between gap-3 py-3.5">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <label className="flex items-center cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => onToggle(todo._id)}
            aria-label={`Mark "${todo.title}" as ${
              todo.done ? "active" : "completed"
            }`}
            className="h-4 w-4 rounded border-neutral-400 accent-neutral-600 cursor-pointer"
          />
        </label>

        {/* Task title (gets strikethrough & muted gray when done) */}
        <Link
          to={`/todos/${todo._id}`}
          className={`text-sm transition-colors hover:underline truncate ${
            todo.done ? "line-through text-neutral-400" : "text-neutral-800"
          }`}
        >
          {todo.title}
        </Link>
      </div>

      <button
        type="button"
        onClick={() => onDelete(todo._id)}
        aria-label="Delete task"
        className={`shrink-0 cursor-pointer transition-colors ${
          todo.done
            ? "text-neutral-300 hover:text-neutral-500"
            : "text-neutral-700 hover:text-red-600"
        }`}
      >
        {/* Clean Trash Can SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.75}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>
      </button>
    </li>
  );
}

export default TodoItems;
