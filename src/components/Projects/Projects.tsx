import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Enum matching your backend
export enum ProjectStatus {
  NEW = 'NEW',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  ON_HOLD = 'ON_HOLD'
}

// TypeScript interface matching backend fields
export interface Project {
  id?: number;
  projectName: string;
  projectKey: string;
  description: string;
  deadline?: string; // ISO date string
  status: ProjectStatus;
}

const API_BASE_URL = 'http://localhost:8082/api/projects';

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'ALL' | ProjectStatus>('ALL');
  const [showModal, setShowModal] = useState(false);
  const [newProject, setNewProject] = useState<Project>({
    projectName: '',
    projectKey: '',
    description: '',
    deadline: '',
    status: ProjectStatus.NEW,
  });

  // Load projects from backend
  useEffect(() => {
    axios.get<Project[]>(API_BASE_URL)
      .then(res => setProjects(res.data))
      .catch(() => setProjects([]));
  }, []);

  // Filtered/search projects
  const filteredProjects = projects.filter(project => {
    const search = searchQuery.trim().toLowerCase();
    const matchesText =
      project.projectName.toLowerCase().includes(search) ||
      project.description.toLowerCase().includes(search);
    const matchesStatus =
      filterStatus === 'ALL' || project.status === filterStatus;
    return matchesText && matchesStatus;
  });

  // Validate project before submit
  function validateProject(p: Project): string | null {
    if (!p.projectName.trim()) return 'Project name is required';
    if (!p.projectKey.trim()) return 'Project key is required';
    if (p.projectKey.length > 20) return 'Project key must be at most 20 characters';
    if (!p.description.trim()) return 'Description is required';
    if (p.description.length > 2000) return 'Description can be at most 2000 characters';
    if (!p.status) return 'Status is required';
    if (p.deadline && new Date(p.deadline) < new Date()) return 'Deadline must be today or in the future';
    return null;
  }

  // Create Project
  async function handleCreateProject() {
    const error = validateProject(newProject);
    if (error) {
      alert(error);
      return;
    }
    try {
      const payload = {
        ...newProject,
        deadline: newProject.deadline || null,
      };
      const res = await axios.post<Project>(API_BASE_URL, payload);
      setProjects(prev => [...prev, res.data]);
      setShowModal(false);
      setNewProject({ projectName: '', projectKey: '', description: '', deadline: '', status: ProjectStatus.NEW });
      alert('Project created!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to create project');
    }
  }

  return (
    <div className="p-8">
      {/* Header and new project */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600 mt-1">Manage and track your project portfolio</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          New Project
        </button>
      </div>

      {/* Filter + Search */}
      <div className="flex items-center space-x-4 mb-6">
        <input
          className="p-2 border rounded"
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search..."
        />
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value as any)}
          className="p-2 border rounded"
        >
          <option value="ALL">All Status</option>
          <option value={ProjectStatus.NEW}>New</option>
          <option value={ProjectStatus.IN_PROGRESS}>In Progress</option>
          <option value={ProjectStatus.COMPLETED}>Completed</option>
          <option value={ProjectStatus.ON_HOLD}>On Hold</option>
        </select>
      </div>

      {/* Projects list grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <div key={project.id} className="bg-white rounded-lg shadow border">
            <div className="p-6">
              <h3 className="font-semibold text-gray-900">{project.projectName}</h3>
              <span className="inline-block rounded-full px-2 py-1 text-xs bg-gray-100 text-gray-800 mt-2">
                {project.status.replace('_', ' ')}
              </span>
              <p className="my-2 text-gray-600 text-sm">{project.description}</p>
              {project.deadline && (
                <p className="text-xs text-gray-500 mb-1">
                  Deadline: {new Date(project.deadline).toLocaleDateString()}
                </p>
              )}
              <span className="text-xs text-gray-400">
                Key: {project.projectKey}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
          <p className="text-gray-600">Try changing your search or status filter.</p>
        </div>
      )}

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow">
            <h3 className="text-lg font-semibold mb-4">Create New Project</h3>
            <div className="space-y-3">
              <input
                type="text"
                value={newProject.projectName}
                onChange={e => setNewProject({ ...newProject, projectName: e.target.value })}
                placeholder="Project Name"
                className="w-full border rounded px-3 py-2"
                maxLength={100}
              />
              <input
                type="text"
                value={newProject.projectKey}
                onChange={e => setNewProject({ ...newProject, projectKey: e.target.value.toUpperCase() })}
                placeholder="Project Key"
                className="w-full border rounded px-3 py-2"
                maxLength={20}
              />
              <textarea
                value={newProject.description}
                onChange={e => setNewProject({ ...newProject, description: e.target.value })}
                placeholder="Description"
                className="w-full border rounded px-3 py-2"
                maxLength={2000}
                rows={3}
              />
              <input
                type="date"
                value={newProject.deadline}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => setNewProject({ ...newProject, deadline: e.target.value })}
                className="w-full border rounded px-3 py-2"
              />
              <select
                value={newProject.status}
                onChange={e => setNewProject({ ...newProject, status: e.target.value as ProjectStatus })}
                className="w-full border rounded px-3 py-2"
              >
                <option value={ProjectStatus.NEW}>New</option>
                <option value={ProjectStatus.IN_PROGRESS}>In Progress</option>
                <option value={ProjectStatus.COMPLETED}>Completed</option>
                <option value={ProjectStatus.ON_HOLD}>On Hold</option>
              </select>
            </div>
            <div className="flex items-center space-x-3 mt-6">
              <button
                onClick={handleCreateProject}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Create Project
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
