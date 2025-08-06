import Task from './Task';

/**
 * Represents a column on the kanban board.
 */
export default class Column {
  id: string;
  title: string;
  tasks: Task[];

  constructor(id: string, title: string, tasks: Task[]) {
    this.id = id;
    this.title = title;
    this.tasks = tasks;
  }
}
