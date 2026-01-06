import { useState } from "react";
import styles from "./TodoInput.module.css";

export default function TodoInput({ addTodo }) {
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <form className={styles.form} onSubmit={submit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task..."
      />
      <button>Add</button>
    </form>
  );
}
