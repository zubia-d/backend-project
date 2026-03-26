import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // Fetch Tasks
  const fetchTasks = async () => {
    const res = await axios.get("/tasks")
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async () => {
    if (!title) return;
    await axios.post("http://localhost:5001/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  // Delete Task
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5001/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ padding: "40px", textAlign: "center", margin: "100px auto", width: "40%", border: "1px solid thistle", borderRadius: "8px" }}>
      <h1>TODO TASK </h1>

      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <p>{task.title}</p>
            <button onClick={() => deleteTask(task.id)}>Done Task</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;