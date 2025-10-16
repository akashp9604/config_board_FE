import { createProject } from "../../api/projectService";

const handleSubmit = async (e) => {
  e.preventDefault();
  const projectData = { name, keyName, description, deadline };
  await createProject(projectData);
  alert("Project created successfully!");
};

