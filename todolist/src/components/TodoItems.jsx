import { useState } from "react";
import styles from "./TodoItems.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faPen } from '@fortawesome/free-solid-svg-icons';

export default function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const save = () => {
    editTodo(todo.id, text);
    setEditing(false);
  };

  return (
    <li className={styles.item}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      {editing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={save}
          autoFocus
        />
      ) : (
        <>
          <span
            className={todo.completed ? styles.done : ""}
          >
            {todo.text}
          </span>
          <button onClick={() => setEditing(true)}>
            <FontAwesomeIcon icon={faPen} />
          </button>
        </>
      )}

      <button onClick={() => deleteTodo(todo.id)}>
        <FontAwesomeIcon icon={faTrash} />
      </button>
    </li>
  );
}
