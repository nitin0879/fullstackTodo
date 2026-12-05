import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItems from "./components/TodoItems";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState("all");

  const onSubmitclick = (e) => {
    e.preventDefault();

    const trimmedText = inputText.trim();
    if (!trimmedText) return;

    setTodos([
      { id: crypto.randomUUID(), title: trimmedText, done: false },
      ...todos,
    ]);

    setInputText("");
  };

  const onToggle = (todoId) => {
    setTodos((prevTodos) => {
      return prevTodos.map((todo) =>
        todo.id === todoId ? { ...todo, done: !todo.done } : { ...todo },
      );
    });
  };

  const onDelete = (todoId) => {
    setTodos((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== todoId);
      //"!==" keep every task execpt click task "===" keeps only the clicked task and erases the rest
    });
  };

  /*
  let lenActive = 0;
  let lenCompleted = 0;

  const visibleTodos = todos.filter((todo) => {});

  const activeCount = todos.filter((todo) => todo.done === false);
  todos.filter((todo) => {
    todo.done === false ? lenActive++ : lenActive + 0;
  });

  const completeCount = todos.filter((todo) => todo.done === true);
  todos.filter((todo) => {
    todo.done === true ? lenCompleted++ : lenCompleted + 0;
  });
  
  These things are not need i am such a dumb guy lol i saw code of ai but trying to do from memory
  i guess i couldn't think like this right now damn
  */

  const lenActive = todos.filter((todo) => !todo.done).length;
  const lenCompleted = todos.filter((todo) => todo.done).length;

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true; //for all cause cause filter's callback answers yes/no and true means yes
  });

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#f4f1ea] p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-serif font-bold text-center mb-4">
          Art Todo List
        </h1>
        <div className="flex items-center justify-center mb-5 gap-2.5">
          <button
            onClick={(e) => setFilter("all")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === "all"
                ? "bg-black text-white"
                : "bg-neutral-200 text-neutral-800 hover:bg-neutral-300"
            }`}
          >
            All: {todos.length}
          </button>
          <button
            onClick={(e) => setFilter("active")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === "active"
                ? "bg-black text-white"
                : "bg-neutral-200 text-neutral-800 hover:bg-neutral-300"
            }`}
          >
            Active: {lenActive}
          </button>
          <button
            onClick={(e) => setFilter("completed")}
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
        />
        <ul className="mt-6 divide-y divide-neutral-200">
          {/* {if (todos.length === 0) {
          "No tasks yet. Add one above."
        } else{
          todos.map((todo) => <li>{todo.todo}</li>)
        }} */}

          {/* copy-paste from ai */}
          {/* change here from todos to visibleTodos */}
          {visibleTodos.length === 0 ? (
            <p className="py-6 text-center text-sm text-neutral-400">
              No tasks yet. Add one above.
            </p>
          ) : (
            visibleTodos.map((todo) => (
              <TodoItems
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          )}
        </ul>
      </div>
    </section>
  );
}

export default App;
