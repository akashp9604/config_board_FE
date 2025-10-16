import React from 'react';
import { Bug, CheckSquare, AlertCircle, Zap, User, MessageSquare, Paperclip } from 'lucide-react';
import { Issue } from '../../types';

interface IssueCardProps {
  issue: Issue;
  onDragStart: (issue: Issue) => void;
}

export function IssueCard({ issue, onDragStart }: IssueCardProps) {
  const getTypeIcon = (type: Issue['type']) => {
    switch (type) {
      case 'Bug': return Bug;
      case 'Task': return CheckSquare;
      case 'Story': return AlertCircle;
      case 'Epic': return Zap;
      default: return AlertCircle;
    }
  };

  const getTypeColor = (type: Issue['type']) => {
    switch (type) {
      case 'Bug': return 'text-red-600 bg-red-100';
      case 'Task': return 'text-blue-600 bg-blue-100';
      case 'Story': return 'text-green-600 bg-green-100';
      case 'Epic': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority: Issue['priority']) => {
    switch (priority) {
      case 'Critical': return 'border-red-500';
      case 'High': return 'border-orange-500';
      case 'Medium': return 'border-yellow-500';
      case 'Low': return 'border-green-500';
      default: return 'border-gray-300';
    }
  };

  const TypeIcon = getTypeIcon(issue.type);

  return (
    <div
      draggable
      onDragStart={() => onDragStart(issue)}
      className={`bg-white border-l-4 ${getPriorityColor(issue.priority)} rounded-lg shadow-sm border border-gray-200 p-4 cursor-move hover:shadow-md transition-shadow`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`p-1.5 rounded ${getTypeColor(issue.type)}`}>
          <TypeIcon className="h-4 w-4" />
        </div>
        <span className="text-xs text-gray-500">#{issue.id}</span>
      </div>

      <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">
        {issue.title}
      </h4>

      {issue.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {issue.description}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {issue.assignee ? (
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">JD</span>
            </div>
          ) : (
            <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="h-3 w-3 text-gray-400" />
            </div>
          )}
          
          <div className="flex items-center space-x-2 text-gray-400">
            {issue.comments.length > 0 && (
              <div className="flex items-center space-x-1">
                <MessageSquare className="h-3 w-3" />
                <span className="text-xs">{issue.comments.length}</span>
              </div>
            )}
            {issue.attachments.length > 0 && (
              <div className="flex items-center space-x-1">
                <Paperclip className="h-3 w-3" />
                <span className="text-xs">{issue.attachments.length}</span>
              </div>
            )}
          </div>
        </div>

        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
          issue.priority === 'Critical' ? 'bg-red-100 text-red-700' :
          issue.priority === 'High' ? 'bg-orange-100 text-orange-700' :
          issue.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
          'bg-green-100 text-green-700'
        }`}>
          {issue.priority}
        </span>
      </div>
    </div>
  );
}