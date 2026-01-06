import TodoItem from "./TodoItems";

export default function TodoList({ todos, toggleTodo, deleteTodo, editTodo }) {
  if (todos.length === 0) return <p style={{ textAlign: "center" }}>No tasks yet</p>;

  return (
    <ul style={{ maxWidth: "500px", margin: "auto", listStyle: "none" }}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </ul>
  );
}
