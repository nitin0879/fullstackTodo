function TodoForm({
  inputText,
  setInputText,
  onSubmitclick,
  isSubmitting = false,
}) {
  return (
    <form onSubmit={onSubmitclick} className="flex gap-3 w-full">
      <input
        type="text"
        placeholder="Add Task"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        disabled={isSubmitting}
        className="flex-1 rounded-full border border-neutral-300 px-4 py-2.5 placeholder:text-neutral-400 focus:outline-none focus:ring-2"
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="text-white rounded-full bg-[#d16341] hover:bg-[#b55630] active:scale-95 px-6 py-2 shrink-0 transition-colors disabled:opacity-50 cursor-pointer"
      >
        {isSubmitting ? "Adding..." : "Submit"}
      </button>
    </form>
  );
}

export default TodoForm;
