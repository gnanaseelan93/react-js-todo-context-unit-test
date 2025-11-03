import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TodoContext } from "../../../context/TodoContext";
import TodoForm from "../../../components/todos/TodoForm";
import userEvent from "@testing-library/user-event";

describe("TodoForm Component (userEvent)", () => {
  it("should submit the form and call addTodo", async () => {
    // ARRANGE
    const addTodo = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoContext.Provider value={{ addTodo }}>
        <TodoForm />
      </TodoContext.Provider>
    );

    const titleInput = screen.getByPlaceholderText(/Enter title/i);
    const statusSelect = screen.getByRole("combobox");
    const submitButton = screen.getByRole("button", { name: /add/i });

    // ACT - simulate real user actions
    await user.type(titleInput, "Test Todo");
    await user.selectOptions(statusSelect, "Pending");
    await user.click(submitButton);

    // ASSERT - verify behavior
    expect(addTodo).toHaveBeenCalledTimes(1);
    const calledArg = addTodo.mock.calls[0][0];

    expect(calledArg.title).toBe("Test Todo");
    expect(calledArg.status).toBe("Pending");
    expect(typeof calledArg.id).toBe("number");

    // ASSERT - reset after submit
    expect(titleInput.value).toBe("");
    expect(statusSelect.value).toBe("Todo");
  });

  it("should NOT call addTodo when title is empty", async () => {
    const addTodo = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoContext.Provider value={{ addTodo }}>
        <TodoForm />
      </TodoContext.Provider>
    );

    const submitButton = screen.getByRole("button", { name: /add/i });

    // ACT – submit without typing title
    await user.click(submitButton);

    // ASSERT – addTodo should NOT be called
    expect(addTodo).not.toHaveBeenCalled();
  });
  it('should have default status as "Todo" on initial render', () => {
    const addTodo = vi.fn();

    render(
      <TodoContext.Provider value={{ addTodo }}>
        <TodoForm />
      </TodoContext.Provider>
    );

    const statusSelect = screen.getByRole("combobox");
    expect(statusSelect.value).toBe("Todo");
  });
  it("should update title state when typing", async () => {
    const addTodo = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoContext.Provider value={{ addTodo }}>
        <TodoForm />
      </TodoContext.Provider>
    );

    const titleInput = screen.getByPlaceholderText(/Enter title/i);

    await user.type(titleInput, "Hello!");
    expect(titleInput.value).toBe("Hello!");
  });
  it("should allow changing status before submit", async () => {
    const addTodo = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoContext.Provider value={{ addTodo }}>
        <TodoForm />
      </TodoContext.Provider>
    );

    const statusSelect = screen.getByRole("combobox");

    await user.selectOptions(statusSelect, "Completed");
    expect(statusSelect.value).toBe("Completed");
  });
  it("should pass id, title and status when submitting", async () => {
    const addTodo = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoContext.Provider value={{ addTodo }}>
        <TodoForm />
      </TodoContext.Provider>
    );

    const titleInput = screen.getByPlaceholderText(/Enter title/i);
    const statusSelect = screen.getByRole("combobox");
    const submitButton = screen.getByRole("button", { name: /add/i });

    await user.type(titleInput, "API Todo");
    await user.selectOptions(statusSelect, "Pending");
    await user.click(submitButton);

    const arg = addTodo.mock.calls[0][0];
    expect(arg).toEqual(
      expect.objectContaining({
        title: "API Todo",
        status: "Pending",
      })
    );
    expect(typeof arg.id).toBe("number");
  });
});
