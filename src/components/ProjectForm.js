import React, { useEffect, useState } from "react";
import { createProject, updateProject } from "../api/projectService";

const ProjectForm = ({ onProjectCreated, editProject, onCancelEdit }) => {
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

  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editProject) {
        await updateProject(editProject.id, project);
        alert("Project updated successfully!");
        onCancelEdit();
      } else {
        await createProject(project);
        alert("Project created successfully!");
      }
      setProject({
        projectName: "",
        projectKey: "",
        description: "",
        deadline: "",
        status: "NOT_STARTED"
      });
      onProjectCreated();
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="projectName"
        placeholder="Project Name"
        value={project.projectName}
        onChange={handleChange}
        required
      />
      <input
        name="projectKey"
        placeholder="Project Key"
        value={project.projectKey}
        onChange={handleChange}
        required
        disabled={!!editProject} // cannot edit projectKey
      />
      <textarea
        name="description"
        placeholder="Description"
        value={project.description}
        onChange={handleChange}
      ></textarea>
      <input type="date" name="deadline" value={project.deadline || ""} onChange={handleChange} />
      <select name="status" value={project.status} onChange={handleChange}>
        <option value="NOT_STARTED">NOT_STARTED</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="COMPLETED">COMPLETED</option>
        <option value="ON_HOLD">ON_HOLD</option>
      </select>
      <button type="submit">{editProject ? "Update Project" : "Create Project"}</button>
      {editProject && <button type="button" onClick={onCancelEdit}>Cancel</button>}
    </form>
  );
};

export default ProjectForm;
