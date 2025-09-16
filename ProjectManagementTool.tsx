import React, { useState } from "react";

type Task = { id: number; title: string; done: boolean; };

const ProjectManagementTool: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([{ id: Date.now(), title: input, done: false }, ...tasks]);
    setInput("");
  }

  function toggleTask(id: number) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function removeTask(id: number) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  return (
    <div style={{ margin: 40, fontFamily: "Arial" }}>
      <h1>Project Management Tool</h1>
      <form onSubmit={addTask}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Add new task" required />
        <button>Add Task</button>
      </form>
      <ul style={{ marginTop: 20 }}>
        {tasks.map(t => (
          <li key={t.id} style={{ marginBottom: 8 }}>
            <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} />
            <span style={{ textDecoration: t.done ? "line-through" : "" }}>{t.title}</span>
            <button onClick={() => removeTask(t.id)} style={{ marginLeft: 10 }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default ProjectManagementTool;