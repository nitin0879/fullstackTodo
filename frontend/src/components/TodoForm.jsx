function TodoForm({ inputText, setInputText, onSubmitclick }) {
  return (
    <form onSubmit={onSubmitclick} className="flex gap-x-4">
      <input
        type="text"
        placeholder="Add Task"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        className="border-black border-4"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default TodoForm;
