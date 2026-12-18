import { useState } from "react";
import "./App.css";

const initialTasks = [
  { id: 1, title: "Submit lab record", done: false },
  { id: 2, title: "Finish assignment", done: true },
  { id: 3, title: "Revise for internal test", done: false },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");

  function addTask(event) {
    event.preventDefault(); // stops the page from reloading
    const title = newTask.trim();
    if (!title) return; // ignore empty input
    setTasks([...tasks, { id: Date.now(), title, done: false }]);
    setNewTask("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  const doneCount = tasks.filter((task) => task.done).length;

  return (
    <div className="app">
      <header className="logo">
        STUDENT<span>TASK</span>
      </header>

      <main className="container">
        <section className="progress">
          <div>
            <h1>Tasks done</h1>
            <p>keep it up</p>
          </div>
          <div className="count">
            {doneCount}/{tasks.length}
          </div>
        </section>

        <form className="add-row" onSubmit={addTask}>
          <input
            type="text"
            placeholder="write your next task"
            aria-label="New task"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
          />
          <button type="submit" className="add-btn" aria-label="Add task">+</button>
        </form>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? "task done" : "task"}>
              <button
                className="dot"
                onClick={() => toggleTask(task.id)}
                aria-label={`Mark ${task.title} as done`}
                aria-pressed={task.done}
              ></button>
              <span className="title">{task.title}</span>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete ${task.title}`}
              >
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M4 7h16M9 7a3 3 0 0 1 6 0M6 7v10a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V7" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
        {tasks.length === 0 && <p className="empty">No tasks yet. Add one above.</p>}
      </main>
    </div>
  );
}

export default App;