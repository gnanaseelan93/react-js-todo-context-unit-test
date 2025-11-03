import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoItems from "../../../components/todos/TodoItems";
import { TodoContext } from "../../../context/TodoContext";


describe("TodoItems Component", () => {
  const mockTodo = { id: 1, title: "Test Todo", status: "Pending" };

  let deleteTodoMock;
  let updateTodoMock;

  beforeEach(() => {
    deleteTodoMock = vi.fn();
    updateTodoMock = vi.fn();
  });

  it("renders todo title and status in display mode", () => {
    // Arrange
    render(
      <TodoContext.Provider value={{ deleteTodo: deleteTodoMock, updateTodo: updateTodoMock }}>
        <TodoItems todo={mockTodo} />
      </TodoContext.Provider>
    );

    // Act
    const title = screen.getByText(/Title: Test Todo/i);
    const status = screen.getByText(/Satus: Pending/i);
    const deleteBtn = screen.getByText(/delete/i);
    const editBtn = screen.getByText(/Edit/i);

    // Assert
    expect(title).toBeInTheDocument();
    expect(status).toBeInTheDocument();
    expect(deleteBtn).toBeInTheDocument();
    expect(editBtn).toBeInTheDocument();
  });

  it("calls deleteTodo when delete button is clicked", async () => {
    render(
      <TodoContext.Provider value={{ deleteTodo: deleteTodoMock, updateTodo: updateTodoMock }}>
        <TodoItems todo={mockTodo} />
      </TodoContext.Provider>
    );

    const deleteBtn = screen.getByText(/delete/i);
    await userEvent.click(deleteBtn);

    expect(deleteTodoMock).toHaveBeenCalledTimes(1);
    expect(deleteTodoMock).toHaveBeenCalledWith(mockTodo.id);
  });

  it("switches to edit mode when Edit button is clicked", async () => {
    render(
      <TodoContext.Provider value={{ deleteTodo: deleteTodoMock, updateTodo: updateTodoMock }}>
        <TodoItems todo={mockTodo} />
      </TodoContext.Provider>
    );

    const editBtn = screen.getByText(/Edit/i);
    await userEvent.click(editBtn);

    // Check inputs in edit mode
    const titleInput = screen.getByDisplayValue(mockTodo.title);
    const statusSelect = screen.getByDisplayValue(mockTodo.status);
    const saveBtn = screen.getByText(/save/i);
    const cancelBtn = screen.getByText(/cancel/i);

    expect(titleInput).toBeInTheDocument();
    expect(statusSelect).toBeInTheDocument();
    expect(saveBtn).toBeInTheDocument();
    expect(cancelBtn).toBeInTheDocument();
  });

  it("updates todo when save button is clicked", async () => {
    render(
      <TodoContext.Provider value={{ deleteTodo: deleteTodoMock, updateTodo: updateTodoMock }}>
        <TodoItems todo={mockTodo} />
      </TodoContext.Provider>
    );

    const editBtn = screen.getByText(/Edit/i);
    await userEvent.click(editBtn);

    const titleInput = screen.getByDisplayValue(mockTodo.title);
    const statusSelect = screen.getByDisplayValue(mockTodo.status);
    const saveBtn = screen.getByText(/save/i);

    // Act - update values
    await userEvent.clear(titleInput);
    await userEvent.type(titleInput, "Updated Todo");
    await userEvent.selectOptions(statusSelect, "Completed");
    await userEvent.click(saveBtn);

    // Assert
    expect(updateTodoMock).toHaveBeenCalledTimes(1);
    expect(updateTodoMock).toHaveBeenCalledWith({
      id: mockTodo.id,
      title: "Updated Todo",
      status: "Completed",
    });
  });

  it("cancels edit mode when cancel button is clicked", async () => {
    render(
      <TodoContext.Provider value={{ deleteTodo: deleteTodoMock, updateTodo: updateTodoMock }}>
        <TodoItems todo={mockTodo} />
      </TodoContext.Provider>
    );

    const editBtn = screen.getByText(/Edit/i);
    await userEvent.click(editBtn);

    const cancelBtn = screen.getByText(/cancel/i);
    await userEvent.click(cancelBtn);

    // Back to display mode
    expect(screen.getByText(/Title: Test Todo/i)).toBeInTheDocument();
    expect(screen.getByText(/Satus: Pending/i)).toBeInTheDocument();
  });
});
