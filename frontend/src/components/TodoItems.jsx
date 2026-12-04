function TodoItems({ todo, onToggle, onDelete }) {
  return (
    <li className="flex gap-4">
      <label>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={(e) => {
            onToggle(todo.id /*, e.target.checked */);
          }}
        />
        {todo.title}
      </label>
      <button
        onClick={(e) => {
          onDelete(todo.id);
        }}
      >
        delete it
      </button>
    </li>
  );
}

export default TodoItems;
