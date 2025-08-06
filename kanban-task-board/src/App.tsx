import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import Task from "./models/Task";
import { StorageService } from "./services/StorageService";
import Board from "./components/Board";
import "./index.css";

function App() {
  const [tasks, setTasks] = useState<{ [key: string]: Task[] }>({
    todo: [],
    doing: [],
    done: []
  });

  const [newTaskText, setNewTaskText] = useState("");

  // Ladda tasks från localStorage
  useEffect(() => {
    const stored = StorageService.load();
    setTasks(stored);
  }, []);

  // Spara varje gång tasks ändras
  useEffect(() => {
    StorageService.save(tasks);
  }, [tasks]);

  // Lägg till ny task
  const addTask = () => {
    if (!newTaskText.trim()) return;

    const newTask: Task = {
      id: uuidv4(),
      title: newTaskText.trim(),
      description: ""
    };

    setTasks(prev => ({
      ...prev,
      todo: [...prev.todo, newTask]
    }));

    setNewTaskText("");
  };

  // När drag startar
  const onDragStart = (e: React.DragEvent, task: Task, column: string) => {
    e.dataTransfer.setData("text", JSON.stringify({ task, from: column }));
  };

  // När task släpps
  const onDrop = (e: React.DragEvent, targetColumn: string) => {
    e.preventDefault();

    const data = e.dataTransfer.getData("text");
    if (!data) return;

    const { task, from } = JSON.parse(data);
    if (from === targetColumn) return;

    setTasks(prev => {
      const source = prev[from].filter(t => t.id !== task.id);
      const destination = [...prev[targetColumn], task];
      return {
        ...prev,
        [from]: source,
        [targetColumn]: destination
      };
    });
  };

  // För att tillåta drop
  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="App">
      <h1>Kanban Task Board</h1>

      <div className="add-task">
        <input
          value={newTaskText}
          onChange={e => setNewTaskText(e.target.value)}
          placeholder="Add new task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <Board
        tasks={tasks}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragStart={onDragStart}
      />
    </div>
  );
}

export default App;
