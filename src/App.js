import React, { useState } from "react";
import "./App.css";
function App() {
  const [task, setTask] = useState("");
  const [items, setItems] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const additems = () => {
    if (task === "") return;

    if (editIndex !== null) {
      // This scope an update existing item
      const updatedItems = [...items];
      updatedItems[editIndex] = task;
      setItems(updatedItems);
      setEditIndex(null);
    } else {
      // This scope adds a new item
      setItems([...items, task]);
    }

    setTask("");
  };

  const deleteitems = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const edititems = (index) => {
    setTask(items[index]);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h2>Task Manager</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter the task"
      />

      <button onClick={additems}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <ul>
        {items.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => edititems(index)}>Edit</button>
            <button onClick={() => deleteitems(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;