import React, { useEffect, useState } from "react";
import { createProject, updateProject } from "../api/projectService";
import { toast } from "react-toastify";

const ProjectFormModal = ({ isOpen, onClose, onRefresh, editProject }) => {
  const [project, setProject] = useState({
    projectName: "",
    projectKey: "",
    description: "",
    deadline: "",
    status: "NOT_STARTED"
  });

  useEffect(() => {
    if (editProject) setProject(editProject);
  }, [editProject]);

  const handleChange = (e) => setProject({ ...project, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editProject) await updateProject(editProject.id, project);
      else await createProject(project);

      toast.success(editProject ? "Project updated!" : "Project created!");
      setProject({ projectName: "", projectKey: "", description: "", deadline: "", status: "NOT_STARTED" });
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
        <h2 className="text-xl mb-4">{editProject ? "Edit Project" : "New Project"}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input name="projectName" placeholder="Project Name" value={project.projectName} onChange={handleChange} required className="border p-2 rounded"/>
          <input name="projectKey" placeholder="Project Key" value={project.projectKey} onChange={handleChange} required disabled={!!editProject} className="border p-2 rounded"/>
          <textarea name="description" placeholder="Description" value={project.description} onChange={handleChange} className="border p-2 rounded"/>
          <input type="date" name="deadline" value={project.deadline || ""} onChange={handleChange} className="border p-2 rounded"/>
          <select name="status" value={project.status} onChange={handleChange} className="border p-2 rounded">
            <option value="NOT_STARTED">NOT_STARTED</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="ON_HOLD">ON_HOLD</option>
          </select>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{editProject ? "Update" : "Create"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectFormModal;
