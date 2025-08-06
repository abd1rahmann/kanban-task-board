import Task from "../models/Task";

export class StorageService {
  static save(data: { [key: string]: Task[] }) {
    localStorage.setItem("tasks", JSON.stringify(data));
  }

  static load(): { [key: string]: Task[] } {
    const data = localStorage.getItem("tasks");
    if (data) return JSON.parse(data);
    return { todo: [], doing: [], done: [] };
  }
}
