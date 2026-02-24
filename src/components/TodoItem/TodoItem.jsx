import bin from "../../assets/bin.svg";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item-custom ${todo.completed ? "completed" : ""}`}>
      <div
        className="d-flex align-items-center flex-grow-1"
        onClick={() => onToggle(todo.id, todo.completed)}
      >
        <input
          type="checkbox"
          className="form-check-input d-none"
          checked={todo.completed === 1}
          readOnly
        />
        <span className="task-text">{todo.task}</span>
      </div>

      <button
        className="delete-icon-btn"
        onClick={(e) => {
          // stopPropagation prevents the click event from "bubbling up" to the parent div.
          // This ensures that clicking the delete button doesn't trigger the 'toggle completed' action.
          e.stopPropagation();
          onDelete(todo.id);
        }}
      >
        <img src={bin} alt="delete" className="bin-icon" />
      </button>
    </div>
  );
}

export default TodoItem;
