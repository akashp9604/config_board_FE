import { useEffect, useState } from "react";
import { getProjects } from "../api/projectService";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  return (
    <div>
      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            {p.name} ({p.keyName})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
