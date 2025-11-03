import { describe, it, expect } from "vitest";
import { reducer } from "../../.././context/TodoContext"; 

describe("Todo Reducer", () => {
  const initialState = { todos: [], loading: false, error: null };

  it("adds a todo", () => {
    // Arrange
    const newTodo = { id: 1, title: "Test Todo", status: "Todo" };
    const action = { type: "TODO_ADD", payload: newTodo };

    // Act
    const state = reducer(initialState, action);

    // Assert
    expect(state.todos.length).toBe(1);
    expect(state.todos[0]).toEqual(newTodo);
  });

  it("deletes a todo", () => {
    const stateWithTodo = { todos: [{ id: 1, title: "Test", status: "Todo" }], loading: false, error: null };
    const action = { type: "TODO_DELETE", payload: 1 };

    const state = reducer(stateWithTodo, action);

    expect(state.todos.length).toBe(0);
  });

  it("updates a todo", () => {
    const stateWithTodo = { todos: [{ id: 1, title: "Old", status: "Todo" }], loading: false, error: null };
    const updatedTodo = { id: 1, title: "Updated", status: "Completed" };
    const action = { type: "TODO_UPDATE", payload: updatedTodo };

    const state = reducer(stateWithTodo, action);

    expect(state.todos[0]).toEqual(updatedTodo);
  });

  it("returns same state for unknown action", () => {
    const action = { type: "UNKNOWN" };
    const state = reducer(initialState, action);
    expect(state).toEqual(initialState);
  });
});
