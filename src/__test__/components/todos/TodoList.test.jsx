import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TodoContext } from "../../../context/TodoContext";
import TodoList from "../../../components/todos/TodoList";


describe("TodoList Component", () => {
  it("renders todo items when todos exist", () => {
    // Arrange
    const mockTodos = [
      { id: 1, title: "Test Todo 1", status: "Pending" },
      { id: 2, title: "Test Todo 2", status: "Completed" },
    ];

    // Act
    render(
      <TodoContext.Provider value={{ todos: mockTodos }}>
        <TodoList />
      </TodoContext.Provider>
    );

    // Assert
    expect(screen.queryByText(/No Data/i)).not.toBeInTheDocument();

    // Check for text of each todo
    expect(screen.getByText(/Test Todo 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Todo 2/i)).toBeInTheDocument();

    // Optionally, check for status text
    expect(screen.getByText(/Pending/i)).toBeInTheDocument();
    expect(screen.getByText(/Completed/i)).toBeInTheDocument();
  });

  it("renders 'No Data' when todos array is empty", () => {
    // Arrange
    const mockTodos = [];

    // Act
    render(
      <TodoContext.Provider value={{ todos: mockTodos }}>
        <TodoList />
      </TodoContext.Provider>
    );

    // Assert
    expect(screen.getByText(/No Data/i)).toBeInTheDocument();
  });

  it("always renders the heading", () => {
    render(
      <TodoContext.Provider value={{ todos: [] }}>
        <TodoList />
      </TodoContext.Provider>
    );

    const heading = screen.getByRole("heading", { level: 4 });
    expect(heading).toHaveTextContent(/Todo List/i);
  });
});
