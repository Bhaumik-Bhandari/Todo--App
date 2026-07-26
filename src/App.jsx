import { Todo } from './ToDo.jsx';
import { useState } from 'react';
import { TaskList } from './Task.jsx';

function App() {
    const [todos, setTodos] = useState([]);
    const [filter, setFilter] = useState("all");

    return(<>
    <Todo todos={todos} setTodos={setTodos} />
    <TaskList todos={todos} setTodos={setTodos} filter={filter} setFilter={setFilter}/>
    </>);  
}

export default App  