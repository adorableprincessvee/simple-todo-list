import styles from "./Filter.module.css";

export default function Filter({ setFilter }) {
  return (
    <div className={styles.filter}>
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("active")}>Active</button>
      <button onClick={() => setFilter("completed")}>Completed</button>
    </div>
  );
}
