import React, { useContext, useState } from "react";
import { TodoContext } from "../../context/TodoContext";

function TodoItems({ todo }) {
  const [editable, setEditable] = useState(false);
  const [editableTitle, setEditableTitle] = useState(todo.title);
  const [editableStatus, setEditableStatus] = useState(todo.status);

  const { deleteTodo, updateTodo } = useContext(TodoContext);

  function handleEdite() {
    setEditable((pre) => !pre);
  }

  function handleTodoDelete(id) {
    deleteTodo(id);
  }

  function handleSave(e) {
    e.preventDefault();
    const uTodo = { id: todo.id, title: editableTitle, status: editableStatus };
    updateTodo(uTodo);
    setEditable((pre) => !pre);
  }
  return (
    <div>
      {!editable ? (
        <ul>
          <li>Title: {todo.title}</li>
          <li>Satus: {todo.status}</li>
          <button onClick={() => handleTodoDelete(todo.id)}>delete</button>
          <button onClick={handleEdite}>Edit</button>
        </ul>
      ) : (
        <form onSubmit={handleSave}>
          <label> Title : </label>
          <input
            id="title"
            type="text"
            value={editableTitle}
            placeholder="Enter title .."
            onChange={(e) => setEditableTitle(e.target.value)}
            required
          />
          <label> Status : </label>
          <select
            id="status"
            onChange={(e) => setEditableStatus(e.target.value)}
            value={editableStatus}
          >
            <option value="Todo">Todo</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>

          <button type="submit">save</button>
          <button type="button" onClick={handleEdite}>
            cancel
          </button>
        </form>
      )}
    </div>
  );
}

export default TodoItems;
