import React, { useState } from "react";
import ProjectFormModal from "../components/ProjectFormModal";
import KanbanBoard from "../components/KanbanBoard";

const ProjectsPage = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Project Board</h1>
      <button
        onClick={() => setModalOpen(true)}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        + New Project
      </button>

      <KanbanBoard />

      <ProjectFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onRefresh={() => window.location.reload()}
        editProject={null}
      />
    </div>
  );
};

export default ProjectsPage;
