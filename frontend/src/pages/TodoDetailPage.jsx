import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function TodoDetailPage() {
  const { id } = useParams();
  const [todo, setTodo] = useState(null);
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function fetchTodoDetail() {
      setIsLoading(true);
      setTodo(null);
      setNotes("");
      setError(null);
      setSaveError(null);
      setSaveSuccess(false);

      try {
        const res = await fetch(`/api/todos/${id}`, {
          method: "GET",
          credentials: "include",
        });

        if (!isActive) return;

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(
            data.error || data.message || `Failed to load todo (${res.status})`,
          );
        }

        const loadedTodo = data.todo ?? data;
        setTodo(loadedTodo);
        setNotes(loadedTodo?.notes ?? "");
      } catch (err) {
        if (!isActive) return;
        setError(err.message || "Could not load todo details.");
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    fetchTodoDetail();

    return () => {
      isActive = false;
    };
  }, [id]);

  const handleSaveNotes = async (e) => {
    e.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ notes }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.error || data.message || `Failed to save notes (${res.status})`,
        );
      }

      const updatedTodo = data.todo ?? data;
      setTodo(updatedTodo);
      setNotes(updatedTodo?.notes ?? "");
      setSaveSuccess(true);
    } catch (err) {
      setSaveError(err.message || "Could not save notes.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="flex-1 flex items-center justify-center bg-[#f4f1ea] p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <div className="mb-6">
          <Link
            to="/"
            className="text-sm font-medium text-neutral-600 hover:text-black underline"
          >
            &larr; Back to Todos
          </Link>
        </div>

        {isLoading ? (
          <p className="py-6 text-center text-sm text-neutral-400">
            Loading task...
          </p>
        ) : error ? (
          <p className="py-6 text-center text-sm text-red-500">{error}</p>
        ) : !todo ? (
          <p className="py-6 text-center text-sm text-neutral-400">
            Task not found.
          </p>
        ) : (
          <div className="space-y-4">
            <h1 className="text-2xl font-serif font-bold">
              {todo.title ?? todo.todo}
            </h1>
            <p className="text-sm text-neutral-600">
              Status:{" "}
              <span className="font-medium text-black">
                {todo.done ? "Completed" : "Active"}
              </span>
            </p>

            <form onSubmit={handleSaveNotes} className="space-y-2 pt-2">
              <label
                htmlFor="notes"
                className="block text-sm font-medium text-neutral-700"
              >
                Notes
              </label>
              <textarea
                id="notes"
                rows={4}
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setSaveError(null);
                  setSaveSuccess(false);
                }}
                placeholder="No notes yet. Add details here..."
                disabled={isSaving}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2"
              />
              {saveError && <p className="text-sm text-red-500">{saveError}</p>}
              {saveSuccess && (
                <p className="text-sm text-emerald-600">Notes saved.</p>
              )}
              <button
                type="submit"
                disabled={isSaving}
                className="rounded-lg bg-black text-white px-4 py-2 text-sm font-medium disabled:opacity-50 cursor-pointer"
              >
                {isSaving ? "Saving..." : "Save Notes"}
              </button>
            </form>

            <p className="text-xs text-neutral-400 break-all">
              ID: {todo._id ?? id}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
