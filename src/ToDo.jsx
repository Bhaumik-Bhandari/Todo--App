import { useState } from "react";

export function Todo({ todos, setTodos, setShowTodo }) {

  const [task, setTask] = useState("");

  function Addtask() {
    if (!task.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: task.trim(),
      completed: false
    };

    setTodos([...todos, newTodo]);
    setTask("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function ToggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed
            }
          : todo
      )
    );
  }

  return (
    <div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold text-slate-800">
          Add Todo
        </h2>

        <button
          onClick={() => setShowTodo(false)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-semibold shadow transition"
        >
          Tasks
        </button>
      </div>

      <div className="flex gap-3 mb-4">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
          className="flex-1 border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={Addtask}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl text-xl shadow transition"
        >
          +
        </button>
      </div>

      {todos.map((todo) => (
        <div
          key={todo.id}
          className={`flex items-center gap-3 p-3 rounded-xl mb-2 shadow-sm ${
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
            className={`flex-1 ${
              todo.completed
                ? "text-green-700 line-through"
                : "text-slate-800"
            }`}
          >
            {todo.text}
          </span>

          <button
            onClick={() => deleteTodo(todo.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
          >
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}