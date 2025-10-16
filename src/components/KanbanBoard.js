import React, { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { getAllProjects, updateProject } from "../api/projectService";
import { toast } from "react-toastify";

const STATUSES = ["NOT_STARTED", "IN_PROGRESS", "COMPLETED", "ON_HOLD"];

const KanbanBoard = () => {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    try {
      const res = await getAllProjects();
      setProjects(res.data);
    } catch (err) {
      toast.error("Error loading projects: " + (err.response?.data?.message || err.message));
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return; // same column, ignore

    const projectId = draggableId;
    const newStatus = destination.droppableId;

    try {
      const projectToUpdate = projects.find((p) => p.id.toString() === projectId);
      if (!projectToUpdate) return;
      await updateProject(projectId, { ...projectToUpdate, status: newStatus });
      toast.success(`Moved to ${newStatus}`);
      fetchProjects();
    } catch (err) {
      toast.error("Failed to update status: " + (err.response?.data?.message || err.message));
    }
  };

  const grouped = STATUSES.reduce((acc, status) => {
    acc[status] = projects.filter((p) => p.status === status);
    return acc;
  }, {});

  return (
    <div className="mt-6">
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-4 gap-4">
          {STATUSES.map((status) => (
            <Droppable droppableId={status} key={status}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`p-3 rounded-lg min-h-[60vh] ${
                    snapshot.isDraggingOver ? "bg-blue-100" : "bg-gray-100"
                  }`}
                >
                  <h2 className="text-lg font-semibold mb-2">{status.replace("_", " ")}</h2>
                  {grouped[status].map((project, index) => (
                    <Draggable
                      key={project.id.toString()}
                      draggableId={project.id.toString()}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="bg-white p-3 rounded shadow mb-2"
                        >
                          <h3 className="font-semibold">{project.projectName}</h3>
                          <p className="text-sm text-gray-600">{project.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            Deadline: {project.deadline || "N/A"}
                          </p>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default KanbanBoard;
