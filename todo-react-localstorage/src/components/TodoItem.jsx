export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
    return (
      <div className="todo">
        <span
          onClick={() => toggleTodo(todo.id)}
          className={todo.completed ? "completed" : ""}
        >
          {todo.text}
        </span>
  
        <button onClick={() => deleteTodo(todo.id)}>🗑</button>
      </div>
    );
  }
  