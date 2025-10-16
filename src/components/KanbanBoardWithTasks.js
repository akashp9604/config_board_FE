import TaskFormModal from "./TaskFormModal";

const KanbanBoardWithTasks = () => {
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [editTask, setEditTask] = useState(null);

  const handleAddTask = (projectId) => {
    setSelectedProjectId(projectId);
    setEditTask(null);
    setTaskModalOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedProjectId(task.project.id);
    setEditTask(task);
    setTaskModalOpen(true);
  };

  // ... existing drag-drop and fetch logic ...

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-4 gap-4">
          {projects.map(project => (
            <div key={project.id} className="bg-gray-100 p-2 rounded">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-bold">{project.projectName}</h2>
                <button onClick={() => handleAddTask(project.id)} className="px-2 py-1 bg-green-500 text-white rounded text-xs">+ Task</button>
              </div>
              {STATUSES.map(status => (
                <Droppable key={status} droppableId={`${project.id}_${status}`}>
                  {(provided, snapshot) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} className={`mt-2 min-h-[100px] p-2 rounded ${snapshot.isDraggingOver ? "bg-blue-100" : "bg-gray-200"}`}>
                      <h3 className="text-sm font-semibold">{status.replace("_"," ")}</h3>
                      {(tasksByProject[project.id] || []).filter(t => t.status === status).map((task, index) => (
                        <Draggable key={task.id.toString()} draggableId={task.id.toString()} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="bg-white p-2 rounded shadow mb-2 flex justify-between items-center"
                            >
                              <span>{task.title}</span>
                              <button onClick={() => handleEditTask(task)} className="px-1 py-0.5 bg-yellow-400 rounded text-xs">Edit</button>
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
          ))}
        </div>
      </DragDropContext>

      <TaskFormModal
        isOpen={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onRefresh={fetchTasks}
        projectId={selectedProjectId}
        editTask={editTask}
      />
    </>
  );
};
