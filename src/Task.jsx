export function TaskList({
  todos,
  filter,
  setFilter,
  setTodos,
  setShowTodo,
}) {
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  function ToggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
              label: !todo.completed ? "completed" : "Pending",
            }
          : todo
      )
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-7">
        <h2 className="text-3xl font-bold text-slate-800">
          Tasks
        </h2>

        <button
          onClick={() => setShowTodo(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-semibold shadow-md transition-all duration-200"
        >
          Add Task
        </button>
      </div>

      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
            filter === "all"
              ? "bg-blue-600 text-white shadow"
              : "bg-slate-100 text-slate-700 hover:bg-blue-100"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
            filter === "active"
              ? "bg-blue-600 text-white shadow"
              : "bg-slate-100 text-slate-700 hover:bg-blue-100"
          }`}
        >
          Active
        </button>

        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
            filter === "completed"
              ? "bg-blue-600 text-white shadow"
              : "bg-slate-100 text-slate-700 hover:bg-blue-100"
          }`}
        >
          Completed
        </button>
      </div>

      {filteredTodos.length === 0 ? (
        <p className="text-center text-slate-500 py-8 text-lg">
          No tasks for today 🎉
        </p>
      ) : (
        filteredTodos.map((todo) => (
          <div
            key={todo.id}
            className={`flex items-center gap-4 p-4 rounded-2xl mb-3 shadow-sm transition-all duration-200 ${
              todo.completed
                ? "bg-green-100 border border-green-300"
                : "bg-slate-100 hover:bg-slate-200"
            }`}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => ToggleComplete(todo.id)}
              className="w-5 h-5 accent-green-600 cursor-pointer"
            />

            <span
              className={`font-medium text-lg ${
                todo.completed
                  ? "text-green-700 line-through"
                  : "text-slate-800"
              }`}
            >
              {todo.text}
            </span>
          </div>
        ))
      )}
    </div>
  );
}