import React, { useContext, useState } from "react";
import { TodoContext } from "../../context/TodoContext";

function TodoForm() {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Todo");
  const { addTodo } = useContext(TodoContext);

  function handleSumbit(e) {
    e.preventDefault();
    const newTodo = { id: Date.now(), title: title, status: status };
    addTodo(newTodo);
    setTitle("");
    setStatus("Todo");
  }
  return (
    <div>
      <h3>Create new Todo</h3>
      <form onSubmit={handleSumbit}>
        <label> Title : </label>
        <input
          id="title"
          type="text"
          value={title}
          placeholder="Enter title .."
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <label> Status : </label>
        <select
          id="status"
          onChange={(e) => setStatus(e.target.value)}
          value={status}
        >
          <option value="Todo">Todo</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default TodoForm;
