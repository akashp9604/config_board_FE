import React from 'react';
import { 
  FolderOpen, 
  AlertCircle, 
  TrendingUp, 
  Users,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { mockProjects, mockIssues } from '../../data/mockData';

export function Dashboard() {
  const activeProjects = mockProjects.filter(p => p.status === 'Active').length;
  const openIssues = mockIssues.filter(i => i.status !== 'Done').length;
  const criticalIssues = mockIssues.filter(i => i.priority === 'Critical').length;
  
  const recentActivity = [
    {
      id: '1',
      type: 'issue_created',
      message: 'John created issue "Fix cart calculation bug"',
      time: '2 hours ago',
      icon: AlertCircle,
      color: 'text-red-500'
    },
    {
      id: '2',
      type: 'issue_completed',
      message: 'Sarah completed "Setup push notifications"',
      time: '4 hours ago',
      icon: CheckCircle,
      color: 'text-green-500'
    },
    {
      id: '3',
      type: 'project_updated',
      message: 'Mike updated "Data Analytics Dashboard"',
      time: '1 day ago',
      icon: FolderOpen,
      color: 'text-blue-500'
    },
  ];

  const overviewCards = [
    {
      title: 'Active Projects',
      value: activeProjects,
      icon: FolderOpen,
      color: 'bg-blue-500',
      description: 'Projects in progress'
    },
    {
      title: 'Open Issues',
      value: openIssues,
      icon: AlertCircle,
      color: 'bg-orange-500',
      description: 'Issues to resolve'
    },
    {
      title: 'Critical Issues',
      value: criticalIssues,
      icon: AlertTriangle,
      color: 'bg-red-500',
      description: 'High priority items'
    },
    {
      title: 'Team Members',
      value: 12,
      icon: Users,
      color: 'bg-green-500',
      description: 'Active contributors'
    }
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your projects.</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {overviewCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{card.description}</p>
                </div>
                <div className={`${card.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <Icon className={`h-5 w-5 mt-0.5 ${activity.color}`} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <button className="text-blue-600 hover:text-blue-500 text-sm font-medium mt-4">
              View all activity
            </button>
          </div>
        </div>

        {/* Sprint Progress */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Sprint Progress</h2>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">Current Sprint</span>
                  <span className="text-sm text-gray-500">7 of 10 issues completed</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-xs text-gray-600">Days Left</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900">5</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-xs text-gray-600">Velocity</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900">1.4</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Projects Preview */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Active Projects</h2>
        </div>
        <div className="p-6">
          <div className="grid gap-4">
            {mockProjects.filter(p => p.status === 'Active').map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-semibold text-sm">{project.key}</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{project.name}</h3>
                    <p className="text-sm text-gray-500">{project.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{project.progress}%</div>
                    <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-blue-500 h-2 rounded-full" 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}