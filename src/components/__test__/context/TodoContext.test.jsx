import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoContext, TodoContextProvider } from "../../.././context/TodoContext"; 


function TestComponent() {
  return (
    <TodoContext.Consumer>
      {({ todos, addTodo, deleteTodo, updateTodo }) => (
        <div>
          <button
            onClick={() =>
              addTodo({ id: 1, title: "Test Todo", status: "Todo" })
            }
          >
            Add
          </button>
          <button onClick={() => deleteTodo(1)}>Delete</button>
          <button
            onClick={() =>
              updateTodo({ id: 1, title: "Updated", status: "Completed" })
            }
          >
            Update
          </button>
          <ul>
            {todos.map((t) => (
              <li key={t.id}>{t.title}</li>
            ))}
          </ul>
        </div>
      )}
    </TodoContext.Consumer>
  );
}

describe("TodoContextProvider", () => {
  it("adds a todo", async () => {
    render(
      <TodoContextProvider>
        <TestComponent />
      </TodoContextProvider>
    );

    const addBtn = screen.getByText("Add");
    await userEvent.click(addBtn);

    expect(screen.getByText("Test Todo")).toBeInTheDocument();
  });

  it("updates a todo", async () => {
    render(
      <TodoContextProvider>
        <TestComponent />
      </TodoContextProvider>
    );

    const addBtn = screen.getByText("Add");
    const updateBtn = screen.getByText("Update");

    await userEvent.click(addBtn);
    await userEvent.click(updateBtn);

    expect(screen.getByText("Updated")).toBeInTheDocument();
    expect(screen.queryByText("Test Todo")).not.toBeInTheDocument();
  });

  it("deletes a todo", async () => {
    render(
      <TodoContextProvider>
        <TestComponent />
      </TodoContextProvider>
    );

    const addBtn = screen.getByText("Add");
    const deleteBtn = screen.getByText("Delete");

    await userEvent.click(addBtn);
    await userEvent.click(deleteBtn);

    expect(screen.queryByText("Test Todo")).not.toBeInTheDocument();
  });
});
