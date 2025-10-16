import React from "react";
import { deleteProject } from "../api/projectService";
import { toast } from "react-toastify";

const ProjectList = ({ projects, onEdit, onRefresh }) => {
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await deleteProject(id);
        toast.success("Project deleted!");
        onRefresh();
      } catch (err) {
        toast.error(err.response?.data?.message || err.message);
      }
    }
  };

  if (!projects.length) return <p>No projects found.</p>;

  return (
    <ul className="mt-4 space-y-2">
      {projects.map((p) => (
        <li key={p.id} className="border p-2 rounded flex justify-between items-center">
          <div>
            <span className="font-semibold">{p.projectName}</span> ({p.projectKey}) - {p.status}
            {p.deadline && <span className="ml-2 text-gray-500">Deadline: {p.deadline}</span>}
          </div>
          <div className="flex gap-2">
            <button onClick={() => onEdit(p)} className="px-2 py-1 bg-yellow-400 rounded">Edit</button>
            <button onClick={() => handleDelete(p.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProjectList;
