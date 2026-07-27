import { Todo } from "./ToDo.jsx";
import { useEffect, useState } from "react";
import { TaskList } from "./Task.jsx";

function App() {

  const today = new Date().toDateString();

  const [todos, setTodos] = useState(() => {

    const savedTodos = localStorage.getItem("todos");
    const savedDate = localStorage.getItem("todoDate");

    if (savedDate !== today) {
      localStorage.removeItem("todos");
      localStorage.setItem("todoDate", today);
      return [];
    }

    return savedTodos ? JSON.parse(savedTodos) : [];

  });


  const [filter, setFilter] = useState("all");
  const [showTodo, setShowTodo] = useState(false);


  useEffect(() => {

    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("todoDate", today);

  }, [todos, today]);


  return (

    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-blue-100 to-indigo-200 flex justify-center items-center p-5">

      <div className="w-[500px] bg-white rounded-3xl shadow-xl p-7 border border-white">

        {
          showTodo
          ?
          <Todo
            todos={todos}
            setTodos={setTodos}
            setShowTodo={setShowTodo}
          />
          :
          <TaskList
            todos={todos}
            setTodos={setTodos}
            filter={filter}
            setFilter={setFilter}
            setShowTodo={setShowTodo}
          />
        }

      </div>

    </div>

  );
}

export default App;