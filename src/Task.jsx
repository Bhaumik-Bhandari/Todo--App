export function TaskList({ todos, filter, setFilter,setTodos }) {
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  function ToggleComplete(id){
  setTodos(todos.map((todo) => 
      todo.id === id ? 
      {...todo, completed: !todo.completed,
          label: !todo.completed ? "completed" : "Pending",
      }
      : todo ));
}

  return (
    <div>
      <h2>Tasks</h2>

      <button onClick={() => setFilter("all")}>
        All
      </button>

      <button onClick={() => setFilter("active")}>
        Active
      </button>

      <button onClick={() => setFilter("completed")}>
        Completed
      </button>

      {filteredTodos.map((todo) => (
        <p key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => ToggleComplete(todo.id)}
            readOnly
          />

          {todo.text}
        </p>
      ))}
    </div>
  );
}