import { useState } from "react";

export function Todo({todos, setTodos}) {
  const [task, setTask] = useState("");

  function Addtask() {
    if (!task.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function ToggleComplete(id){
    setTodos(todos.map((todo) => 
        todo.id === id ? 
        {...todo, completed: !todo.completed,
            label: !todo.completed ? "completed" : "Pending",
        }
        : todo ));
  }

  return (
    <>
      <input
        type="text" value={task}
        onChange={(e) => setTask(e.target.value)}/>
      <button onClick={Addtask}>+</button>

      <ul>
        {todos.map((todo) => (

          <li key={todo.id} className="flex items-center gap-3">
                <input
                    type="checkbox" checked={todo.completed}
                    onChange={() => ToggleComplete(todo.id)}/>

                <span>{todo.text}</span>

                <button onClick={() => deleteTodo(todo.id)}>
                    Delete
                </button>
            </li>
        ))}
      </ul>
    </>
  );
}