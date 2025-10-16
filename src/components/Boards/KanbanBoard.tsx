import React, { useState } from 'react';
import { Plus, MoreVertical } from 'lucide-react';
import { mockIssues } from '../../data/mockData';
import { Issue } from '../../types';
import { KanbanColumn } from './KanbanColumn';

const columns = [
  { id: 'Backlog', title: 'Backlog', color: 'bg-gray-100' },
  { id: 'To Do', title: 'To Do', color: 'bg-blue-100' },
  { id: 'In Progress', title: 'In Progress', color: 'bg-yellow-100' },
  { id: 'Review', title: 'Review', color: 'bg-purple-100' },
  { id: 'Done', title: 'Done', color: 'bg-green-100' },
];

export function KanbanBoard() {
  const [issues, setIssues] = useState(mockIssues);
  const [draggedIssue, setDraggedIssue] = useState<Issue | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newIssue, setNewIssue] = useState({
    title: '',
    description: '',
    type: 'Task' as Issue['type'],
    priority: 'Medium' as Issue['priority'],
    status: 'To Do' as Issue['status']
  });

  const handleDragStart = (issue: Issue) => {
    setDraggedIssue(issue);
  };

  const handleDrop = (newStatus: Issue['status']) => {
    if (draggedIssue && draggedIssue.status !== newStatus) {
      setIssues(prev => prev.map(issue => 
        issue.id === draggedIssue.id 
          ? { ...issue, status: newStatus, updatedAt: new Date().toISOString() }
          : issue
      ));
    }
    setDraggedIssue(null);
  };

  const getIssuesForColumn = (status: Issue['status']) => {
    return issues.filter(issue => issue.status === status);
  };

  const handleCreateIssue = () => {
    if (newIssue.title && newIssue.description) {
      // In a real app, this would make an API call
      console.log('Creating issue:', newIssue);
      alert('Issue created successfully!');
      setShowCreateModal(false);
      setNewIssue({
        title: '',
        description: '',
        type: 'Task',
        priority: 'Medium',
        status: 'To Do'
      });
    } else {
      alert('Please fill in all required fields');
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kanban Board</h1>
          <p className="text-gray-600 mt-1">Manage your workflow with drag and drop</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Issue</span>
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex space-x-6 overflow-x-auto pb-6">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            issues={getIssuesForColumn(column.id as Issue['status'])}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
            isDragOver={draggedIssue !== null}
          />
        ))}
      </div>

      {/* Sprint Progress */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sprint Progress</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Sprint Burndown</span>
            <span className="text-sm text-gray-500">
              {issues.filter(i => i.status === 'Done').length} of {issues.length} issues completed
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-blue-500 h-3 rounded-full transition-all duration-300" 
              style={{ width: `${(issues.filter(i => i.status === 'Done').length / issues.length) * 100}%` }}
            ></div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{issues.filter(i => i.status !== 'Done').length}</div>
              <div className="text-sm text-gray-600">Remaining</div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{issues.filter(i => i.status === 'In Progress').length}</div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{issues.filter(i => i.status === 'Done').length}</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Issue Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Issue</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  type="text"
                  value={newIssue.title}
                  onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter issue title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  value={newIssue.description}
                  onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Describe the issue"
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    value={newIssue.type}
                    onChange={(e) => setNewIssue({ ...newIssue, type: e.target.value as Issue['type'] })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Task">Task</option>
                    <option value="Bug">Bug</option>
                    <option value="Story">Story</option>
                    <option value="Epic">Epic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select
                    value={newIssue.priority}
                    onChange={(e) => setNewIssue({ ...newIssue, priority: e.target.value as Issue['priority'] })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={newIssue.status}
                    onChange={(e) => setNewIssue({ ...newIssue, status: e.target.value as Issue['status'] })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Backlog">Backlog</option>
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Review">Review</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3 mt-6">
              <button 
                onClick={handleCreateIssue}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Issue
              </button>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors"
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