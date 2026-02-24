import TodoItem from "../TodoItem/TodoItem";

function TodoList({ todos, onToggle, onDelete }) {
  return (
    <div>
      {todos.map((todo) => {
        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
}

export default TodoList;
