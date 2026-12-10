import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoItems from "../components/TodoItems";

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;

    const fetchTodos = async () => {
      try {
        const res = await fetch("/api/todos", { credentials: "include" });
        if (!isActive) return;

        const data = await res.json().catch(() => null);
        if (!res.ok) {
          throw new Error(
            data?.error ||
              data?.message ||
              `Failed to load todos (${res.status})`,
          );
        }
        setTodos(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err) {
        if (!isActive) return;
        setError(err.message || "Could not load todos");
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchTodos();

    return () => {
      isActive = false;
    };
  }, []);

  const onSubmitclick = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedText = inputText.trim();
    if (!trimmedText) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title: trimmedText }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.error || data.message || `Failed to add task (${res.status})`,
        );
      }

      setTodos((prevTodos) => [data, ...prevTodos]);
      setInputText("");
      setError(null);
    } catch (err) {
      setError(err.message || "Could not add task");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onToggle = async (todoId) => {
    const targetTodo = todos.find((todo) => todo._id === todoId);
    if (!targetTodo) return;

    try {
      const res = await fetch(`/api/todos/${todoId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ done: !targetTodo.done }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.error || data.message || `Failed to update task (${res.status})`,
        );
      }

      setTodos((prevTodos) =>
        prevTodos.map((todo) => (todo._id === todoId ? data : todo)),
      );
      setError(null);
    } catch (err) {
      setError(err.message || "Could not update task");
    }
  };

  const onDelete = async (todoId) => {
    try {
      const res = await fetch(`/api/todos/${todoId}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.error || data.message || `Failed to delete task (${res.status})`,
        );
      }

      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== todoId));
      setError(null);
    } catch (err) {
      setError(err.message || "Could not delete task");
    }
  };

  const lenActive = todos.filter((todo) => !todo.done).length;
  const lenCompleted = todos.filter((todo) => todo.done).length;

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true;
  });

  return (
    <section className="flex-1 flex items-center justify-center bg-[#f4f1ea] p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-serif font-bold text-center mb-4">
          Art Todo List
        </h1>
        <div className="flex items-center justify-center mb-5 gap-2.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === "all"
                ? "bg-black text-white"
                : "bg-neutral-200 text-neutral-800 hover:bg-neutral-300"
            }`}
          >
            All: {todos.length}
          </button>
          <button
            type="button"
            onClick={() => setFilter("active")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === "active"
                ? "bg-black text-white"
                : "bg-neutral-200 text-neutral-800 hover:bg-neutral-300"
            }`}
          >
            Active: {lenActive}
          </button>
          <button
            type="button"
            onClick={() => setFilter("completed")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === "completed"
                ? "bg-black text-white"
                : "bg-neutral-200 text-neutral-800 hover:bg-neutral-300"
            }`}
          >
            Completed: {lenCompleted}
          </button>
        </div>
        <TodoForm
          inputText={inputText}
          setInputText={setInputText}
          onSubmitclick={onSubmitclick}
          isSubmitting={isSubmitting}
        />
        {error && (
          <p className="mt-4 text-center text-sm text-red-500">{error}</p>
        )}
        {isLoading ? (
          <p className="mt-6 py-6 text-center text-sm text-neutral-400">
            Loading tasks...
          </p>
        ) : visibleTodos.length === 0 ? (
          error && todos.length === 0 ? null : (
            <p className="mt-6 py-6 text-center text-sm text-neutral-400">
              {todos.length === 0
                ? "No tasks yet. Add one above."
                : `No ${filter} tasks.`}
            </p>
          )
        ) : (
          <ul className="mt-6 divide-y divide-neutral-200">
            {visibleTodos.map((todo) => (
              <TodoItems
                key={todo._id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
