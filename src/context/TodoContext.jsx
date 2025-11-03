import { createContext, useReducer } from "react";

 const TodoContext = createContext();

const initialState = {
  todos: [],
  loading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "TODO_ADD":
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };
    case "TODO_DELETE":
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload),
      };
    case "TODO_UPDATE":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    default:
      return state;
  }
}

 function TodoContextProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  function addTodo(newTodo) {
    dispatch({
      type: "TODO_ADD",
      payload: newTodo,
    });
  }

  function deleteTodo(id) {
    dispatch({
      type: "TODO_DELETE",
      payload: id,
    });
  }
  function updateTodo(uTodo) {
    console.log(uTodo)
    dispatch({
      type: "TODO_UPDATE",
      payload: uTodo,
    });
  }
  return (
    <TodoContext.Provider
      value={{ todos: state.todos, addTodo, deleteTodo, updateTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
}
export{TodoContext,TodoContextProvider, reducer}
