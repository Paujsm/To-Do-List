import { useState } from "react";

export function AddTodo({ onAdd }) {
  // This state stores the text entered by the user in the input field.
  const [task, setTask] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!task.trim()) return;

    onAdd(task);
    setTask("");
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="d-flex flex-column gap-3 align-items-center"
    >
      <input
        type="text"
        className="form-control border-0 bg-light"
        placeholder="What shall we focus on today?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit" className="btn-add-task fw-bold">
        Let's do it!
      </button>
    </form>
  );
}

export default AddTodo;
