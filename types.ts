export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  joinedDate?: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  service: string;
  budget: number;
  message: string;
  date: string;
  read: boolean;
  status: 'New' | 'Replied' | 'Archived';
}

export interface Meeting {
  id: string;
  title: string;
  with: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  type: 'Video' | 'Phone';
}

export interface Course {
  id: string;
  title: string;
  category?: string;
  level: string;
  duration: string;
  rating: number;
  students: number;
  image: string;
  isNew?: boolean;
  isBestseller?: boolean;
  price?: number;
  description?: string;
  modules?: any[];
  instructor?: any;
}

export interface EnrolledCourse extends Course {
  progress: number;
  totalLessons: number;
  completedLessons: number;
  lastAccessed: string;
  nextLesson?: string;
}

export interface Project {
  id: string;
  title: string;
  service: string;
  status: 'Pending' | 'In Progress' | 'Review' | 'Completed';
  progress: number;
  startDate: string;
  dueDate: string;
  manager: string;
  image: string;
  description?: string;
}

export interface Certificate {
  id: number;
  title: string;
  date: string;
  id_code: string;
  image: string;
  studentName?: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface NavItem {
  label: string;
  path: string;
}