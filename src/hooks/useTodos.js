import { useState, useEffect } from "react";
import { todoApi } from "../api";

export function useTodos() {
  // useState is used to manage the local state of the application.
  // 'todos' holds the list of tasks, and 'setTodos' is the function to update it.
  const [todos, setTodos] = useState([]);

  // MOUNTING EFFECT: This hook runs once when the component is first rendered (mounted)
  // useEffect is used to handle side effects, such as fetching data from an API.

  useEffect(() => {
    // Synchronizes the frontend with the backend by fetching the latest tasks.
    refreshTodos();
  }, []); // The empty dependency array [] ensures this code runs only once when the component mounts.

  // SYNCHRONIZATION: Fetches the latest data from the API and updates the state
  const refreshTodos = () => {
    todoApi.getAll().then(setTodos);
  };

  const addTodo = async (task) => {
    await todoApi.create(task);
    refreshTodos();
  };

  const toggleTodo = async (id, currentStatus) => {
    const newStatus = currentStatus === 0 ? 1 : 0;
    await todoApi.update(id, newStatus);
    refreshTodos();
  };

  const deleteTodo = async (id) => {
    await todoApi.delete(id);
    refreshTodos();
  };

  return { todos, addTodo, toggleTodo, deleteTodo };
}
