import React from "react";
import Task from "../models/Task";

interface Props {
  task: Task;
  column: string;
  onDragStart: (e: React.DragEvent, task: Task, column: string) => void;
}

const TaskCard: React.FC<Props> = ({ task, column, onDragStart }) => {
  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart(e, task, column)}
    >
      <h4>{task.title}</h4>
      <p>{task.description}</p>
    </div>
  );
};

export default TaskCard;
