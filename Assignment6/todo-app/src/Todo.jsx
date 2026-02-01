import { useState } from 'react';

const Todo = () => {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    // Add and sort alphabetically (Ascending)
    const updatedList = [...todoList, task.trim()].sort((a, b) => 
      a.toLowerCase().localeCompare(b.toLowerCase())
    );
    setTodoList(updatedList);
    setTask("");
  };

  const deleteTask = (indexToDelete) => {
    setTodoList(todoList.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="todo-container">
      <h2>My Daily Tasks</h2>
      
      <textarea 
        className="task-textarea"
        placeholder="What needs to be done?" 
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      
      <button className="add-btn" onClick={addTask}>Add Task</button>

      <ul>
        {todoList.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            <button className="delete-btn" onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;