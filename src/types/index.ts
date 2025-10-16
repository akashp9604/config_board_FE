export interface User {
  id: string;
  email: string;
  name: string;
  role: 'Admin' | 'Project Manager' | 'Developer' | 'Tester';
  avatar?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  keyName: string; // renamed to match backend unique key field
  lead?: string;
  membersCount: number; // backend tracks number of members
  status: 'Active' | 'Inactive' | 'Completed';
  createdAt: string;
  deadline?: string;
  progress: number;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  type: 'Bug' | 'Task' | 'Story' | 'Epic';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Backlog' | 'To Do' | 'In Progress' | 'Review' | 'Done';
  assignee?: string;
  reporter: string;
  projectId: string;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
  attachments: Attachment[];
}

export interface Comment {
  id: string;
  content: string;
  author: string;
  createdAt: string;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface Notification {
  id: string;
  type: 'Info' | 'Warning' | 'Error' | 'Task Assigned';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, role: User['role']) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}