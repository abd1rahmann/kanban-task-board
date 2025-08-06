import React from "react";
import Task from "../models/Task";
import TaskCard from "./TaskCard";

interface Props {
  title: string;
  tasks: Task[];
  onDrop: (e: React.DragEvent, column: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragStart: (e: React.DragEvent, task: Task, column: string) => void;
}

const Column: React.FC<Props> = ({ title, tasks, onDrop, onDragOver, onDragStart }) => {
  const columnKey = title.toLowerCase(); // todo, doing, done

  return (
    <div
      className="column"
      onDrop={(e) => {
        e.preventDefault();
        onDrop(e, columnKey);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOver(e);
      }}
    >
      <h3>{title}</h3>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          column={columnKey}
          onDragStart={onDragStart}
        />
      ))}
    </div>
  );
};

export default Column;
