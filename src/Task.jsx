export function TaskList({
  todos,
  filter,
  setFilter,
  setTodos,
  setShowTodo
}) {


  const today = new Date();

  const day = today.toLocaleDateString("en-US", {
    weekday: "long"
  });

  const date = today.toLocaleDateString("en-US", {
    day: "numeric"
  });

  const month = today.toLocaleDateString("en-US", {
    month: "long"
  });


  const filteredTodos = todos.filter((todo)=>{

    if(filter==="active") return !todo.completed;

    if(filter==="completed") return todo.completed;

    return true;

  });


  function ToggleComplete(id){

    setTodos(
      todos.map((todo)=>
        todo.id===id
        ?
        {
          ...todo,
          completed:!todo.completed,
          label:!todo.completed?"completed":"Pending"
        }
        :
        todo
      )
    );

  }


  return(
    <div>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            Tasks
          </h2>
          <p className="text-sm text-slate-500">
            {day}, {date} {month}
          </p>
        </div>
        <button
          onClick={()=>setShowTodo(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-semibold shadow transition"
        >
          Add Task
        </button>
      </div>

      <div className="flex gap-6 mb-5 border-b border-slate-200">
        {
          ["all","active","completed"].map((item)=>(

            <button
              key={item}
              onClick={()=>setFilter(item)}
              className={`pb-2 font-semibold relative transition ${
                filter===item
                ?
                "text-blue-600"
                :
                "text-slate-500 hover:text-blue-500"
              }`}
            >
              {item.charAt(0).toUpperCase()+item.slice(1)}

              {
                filter===item &&
                <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 rounded-full"></span>
              }
            </button>
          ))
        }
      </div>
      {
        filteredTodos.length===0
        ?
        <p className="text-center text-slate-500 py-5">
          No tasks for today 🎉
        </p>
        :
        filteredTodos.map((todo)=>(
          <div
            key={todo.id}
            className={`flex items-center gap-3 p-3 rounded-xl mb-3 shadow-sm ${
              todo.completed
              ?
              "bg-green-100 border border-green-300"
              :
              "bg-slate-100 hover:bg-slate-200"
            }`}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={()=>ToggleComplete(todo.id)}
              className="w-5 h-5 accent-green-600 cursor-pointer"
            />
            <span
              className={`font-medium ${
                todo.completed
                ?
                "text-green-700 line-through"
                :
                "text-slate-800"
              }`}
            >
              {todo.text}
            </span>
          </div>
        ))
      }
    </div>
  );
}