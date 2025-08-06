import React from "react";
import Column from "./Column";
import Task from "../models/Task";

interface Props {
  tasks: { [key: string]: Task[] };
  onDrop: (e: React.DragEvent, column: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragStart: (e: React.DragEvent, task: Task, column: string) => void;
}

const Board: React.FC<Props> = ({ tasks, onDrop, onDragOver, onDragStart }) => {
  return (
    <div className="board">
      <Column title="To Do" tasks={tasks.todo} onDrop={onDrop} onDragOver={onDragOver} onDragStart={onDragStart} />
      <Column title="Doing" tasks={tasks.doing} onDrop={onDrop} onDragOver={onDragOver} onDragStart={onDragStart} />
      <Column title="Done" tasks={tasks.done} onDrop={onDrop} onDragOver={onDragOver} onDragStart={onDragStart} />
    </div>
  );
};

export default Board;
