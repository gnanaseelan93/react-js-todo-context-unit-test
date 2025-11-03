import React, { useContext } from "react";
import TodoItems from "../todos/TodoItems";
import { TodoContext } from "../../context/TodoContext";

function TodoList() {
  const { todos } = useContext(TodoContext);
  return (
    <div>
      <h4>................Todo List ............</h4>
      {todos.length > 0 ? (
        todos.map((todo) => <TodoItems todo={todo} key={todo.id} />)
      ) : (
        <p>No Data</p>
      )}
    </div>
  );
}

export default TodoList;
