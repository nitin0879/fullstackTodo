import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();

    const trimmedText = inputText.trim();
    if (!trimmedText) return;

    setTodos([
      { id: crypto.randomUUID(), todo: trimmedText, completed: false },
      ...todos,
    ]);

    setInputText("");
  };

  return (
    <section className="flex min-h-screen flex-col items-center justify-center">
      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Add Task"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="border-black border-4"
        />
        <button type="submit">Submit</button>
      </form>
      <ul>
        {/* {if (todos.length === 0) {
          "No tasks yet. Add one above."
        } else{
          todos.map((todo) => <li>{todo.todo}</li>)
        }} */}

        {/* copy-paste from ai */}

        {todos.length === 0
          ? "No tasks yet. Add one above."
          : todos.map((todo) => <li key={todo.id}>{todo.todo}</li>)}
      </ul>
    </section>
  );
}

export default App;
