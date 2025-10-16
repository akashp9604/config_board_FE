import React from 'react';
import { Plus } from 'lucide-react';
import { Issue } from '../../types';
import { IssueCard } from './IssueCard';

interface KanbanColumnProps {
  column: {
    id: string;
    title: string;
    color: string;
  };
  issues: Issue[];
  onDragStart: (issue: Issue) => void;
  onDrop: (status: Issue['status']) => void;
  isDragOver: boolean;
}

export function KanbanColumn({ column, issues, onDragStart, onDrop, isDragOver }: KanbanColumnProps) {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onDrop(column.id as Issue['status']);
  };

  return (
    <div className="flex-shrink-0 w-80">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className={`${column.color} px-4 py-3 rounded-t-lg border-b border-gray-200`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-gray-900">{column.title}</h3>
              <span className="bg-white text-gray-600 text-xs font-medium px-2 py-1 rounded-full">
                {issues.length}
              </span>
            </div>
            <button className="p-1 hover:bg-white/50 rounded transition-colors">
              <Plus className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>

        <div
          className={`p-4 min-h-[400px] transition-colors ${
            isDragOver ? 'bg-blue-50' : ''
          }`}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className="space-y-3">
            {issues.map((issue) => (
              <IssueCard
                key={issue.id}
                issue={issue}
                onDragStart={onDragStart}
              />
            ))}
            
            {issues.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <p className="text-sm">No issues</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}