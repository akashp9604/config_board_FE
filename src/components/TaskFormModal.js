import React, { useEffect, useState } from "react";
import { createTask, updateTask } from "../api/taskService";
import { toast } from "react-toastify";

const STATUSES = ["NOT_STARTED", "IN_PROGRESS", "COMPLETED", "ON_HOLD"];

const TaskFormModal = ({ isOpen, onClose, onRefresh, projectId, editTask }) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "NOT_STARTED",
    deadline: ""
  });

  useEffect(() => {
    if (editTask) setTask(editTask);
  }, [editTask]);

  const handleChange = (e) => setTask({ ...task, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editTask) await updateTask(editTask.id, task);
      else await createTask(projectId, task);

      toast.success(editTask ? "Task updated!" : "Task created!");
      setTask({ title: "", description: "", status: "NOT_STARTED", deadline: "" });
      onRefresh();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
      <div className="bg-white rounded p-6 w-96">
        <h2 className="text-xl mb-4">{editTask ? "Edit Task" : "New Task"}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            name="title"
            placeholder="Task Title"
            value={task.title}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={task.description}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="date"
            name="deadline"
            value={task.deadline || ""}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <select
            name="status"
            value={task.status}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s.replace("_", " ")}</option>
            ))}
          </select>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{editTask ? "Update" : "Create"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskFormModal;
