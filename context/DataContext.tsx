import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course, Message, User, Meeting, Certificate } from '../types';

interface DataContextType {
  courses: Course[];
  messages: Message[];
  allUsers: User[];
  meetings: Meeting[];
  addCourse: (course: Course) => void;
  updateCourse: (id: string, updates: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  addMessage: (msg: Message) => void;
  markMessageRead: (id: string) => void;
  addMeeting: (meeting: Meeting) => void;
  cancelMeeting: (id: string) => void;
  issueCertificate: (studentId: string, courseId: string) => void;
  stats: {
    totalRevenue: number;
    activeStudents: number;
    courseViews: number;
  };
}

const initialCourses: Course[] = [
    {
        id: '1',
        title: 'Full Stack React & Node',
        category: 'Development',
        level: 'Intermediate',
        duration: '12 Weeks',
        rating: 4.9,
        students: 1240,
        price: 499,
        image: 'https://picsum.photos/seed/react/400/250',
        isBestseller: true,
        description: 'Master the MERN stack with this comprehensive bootcamp style course.',
        instructor: { name: 'Sarah Jenkins', role: 'Senior Engineer' }
    },
    {
        id: '2',
        title: 'UI/UX Design Mastery',
        category: 'Design',
        level: 'Beginner',
        duration: '8 Weeks',
        rating: 4.8,
        students: 850,
        price: 399,
        image: 'https://picsum.photos/seed/design/400/250',
        description: 'Learn to design beautiful interfaces using Figma and Adobe XD.',
        instructor: { name: 'Mike Chen', role: 'Lead Designer' }
    },
    {
        id: '3',
        title: 'Python for Data Science',
        category: 'Data',
        level: 'Advanced',
        duration: '10 Weeks',
        rating: 4.9,
        students: 620,
        price: 599,
        image: 'https://picsum.photos/seed/python/400/250',
        isNew: true,
        instructor: { name: 'Amanda Lo', role: 'Data Scientist' }
    },
    {
        id: '4',
        title: 'Cybersecurity Fundamentals',
        category: 'Security',
        level: 'Beginner',
        duration: '6 Weeks',
        rating: 4.7,
        students: 430,
        price: 449,
        image: 'https://picsum.photos/seed/security/400/250',
        instructor: { name: 'James Wilson', role: 'Security Analyst' }
    },
    {
        id: '5',
        title: 'Cloud Architecture AWS',
        category: 'Development',
        level: 'Advanced',
        duration: '14 Weeks',
        rating: 4.9,
        students: 500,
        price: 699,
        image: 'https://picsum.photos/seed/cloud/400/250',
        instructor: { name: 'Elena Rodriguez', role: 'Cloud Architect' }
    },
    {
        id: '6',
        title: 'Mobile App Dev with Flutter',
        category: 'Development',
        level: 'Beginner',
        duration: '10 Weeks',
        rating: 4.6,
        students: 900,
        price: 299,
        image: 'https://picsum.photos/seed/mobile/400/250',
        instructor: { name: 'David Kim', role: 'Mobile Dev' }
    },
];

const mockMessages: Message[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com', service: 'Development', budget: 50, message: 'Looking for a full platform rebuild.', date: 'Oct 24, 2024', read: false, status: 'New' },
    { id: '2', name: 'Alice Smith', email: 'alice@studio.com', service: 'UI/UX Design', budget: 15, message: 'Need a landing page design.', date: 'Oct 23, 2024', read: true, status: 'Replied' },
];

const mockUsers: User[] = [
    { id: '1', name: 'Alex Morgan', email: 'alex@user.com', role: 'user', joinedDate: 'Jan 10, 2024', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    { id: '2', name: 'Sarah Connor', email: 'sarah@skynet.com', role: 'user', joinedDate: 'Feb 15, 2024' },
    { id: '99', name: 'Admin User', email: 'admin@crisent.tech', role: 'admin', joinedDate: 'Dec 01, 2023', avatar: 'https://ui-avatars.com/api/?name=Admin&background=000&color=fff' }
];

const mockMeetings: Meeting[] = [
    { id: '1', title: 'Project Kickoff', with: 'John Doe', date: '2024-10-30', time: '10:00 AM', status: 'Scheduled', type: 'Video' },
    { id: '2', title: 'Consultation Call', with: 'Alice Smith', date: '2024-11-01', time: '02:00 PM', status: 'Scheduled', type: 'Phone' }
];

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [allUsers, setAllUsers] = useState<User[]>(mockUsers);
  const [meetings, setMeetings] = useState<Meeting[]>(mockMeetings);
  
  // Stats calculation
  const stats = {
      totalRevenue: courses.reduce((acc, curr) => acc + (curr.price || 0) * (curr.students || 0), 0),
      activeStudents: courses.reduce((acc, curr) => acc + (curr.students || 0), 0),
      courseViews: 15420
  };

  const addCourse = (course: Course) => {
      setCourses([course, ...courses]);
  };

  const updateCourse = (id: string, updates: Partial<Course>) => {
      setCourses(courses.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCourse = (id: string) => {
      setCourses(courses.filter(c => c.id !== id));
  };

  const addMessage = (msg: Message) => {
      setMessages([msg, ...messages]);
  };

  const markMessageRead = (id: string) => {
      setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m));
  };

  const addMeeting = (meeting: Meeting) => {
      setMeetings([...meetings, meeting]);
  };

  const cancelMeeting = (id: string) => {
      setMeetings(meetings.map(m => m.id === id ? { ...m, status: 'Cancelled' } : m));
  };

  const issueCertificate = (studentId: string, courseId: string) => {
     // In a real app, this would write to the user's document in a DB.
     // For this mock, we will rely on UI feedback in the Admin panel.
     console.log(`Issued certificate for Course ${courseId} to Student ${studentId}`);
  };

  return (
    <DataContext.Provider value={{ 
        courses, 
        messages, 
        allUsers, 
        meetings,
        addCourse, 
        updateCourse, 
        deleteCourse, 
        addMessage,
        markMessageRead,
        addMeeting,
        cancelMeeting,
        issueCertificate,
        stats
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};