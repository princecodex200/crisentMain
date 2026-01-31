import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course, EnrolledCourse, Project, Certificate, User } from '../types';

interface DashboardData {
  enrolledCourses: EnrolledCourse[];
  projects: Project[];
  wishlist: Course[];
  certificates: Certificate[];
  stats: {
    hoursLearned: number;
    streak: number;
  }
}

interface AuthContextType {
  user: User | null;
  dashboardData: DashboardData;
  login: (email: string, password?: string) => Promise<void>;
  signup: (name: string, email: string, password?: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  enrollCourse: (course: Course) => void;
  addProject: (projectData: Partial<Project>) => void;
  toggleWishlist: (course: Course) => void;
  updateStats: (hours: number) => void;
}

const defaultDashboardData: DashboardData = {
  enrolledCourses: [
    {
      id: '1', // Matched ID with DataContext initialCourses
      title: 'Full Stack React & Node',
      level: 'Intermediate',
      duration: '12 Weeks',
      rating: 4.9,
      students: 1240,
      image: 'https://picsum.photos/seed/react/400/250',
      progress: 75,
      totalLessons: 63,
      completedLessons: 47,
      lastAccessed: '2 hours ago',
      nextLesson: 'Custom Hooks Patterns'
    }
  ],
  projects: [],
  wishlist: [],
  certificates: [],
  stats: {
    hoursLearned: 42,
    streak: 12
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData>(defaultDashboardData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('crisent_user');
    const storedData = localStorage.getItem('crisent_data');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedData) {
      setDashboardData(JSON.parse(storedData));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user) {
        localStorage.setItem('crisent_data', JSON.stringify(dashboardData));
    }
  }, [dashboardData, user]);

  const login = async (email: string, password?: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        let newUser: User;
        
        // Mock Admin Login
        if (email === 'admin@crisent.tech') {
             newUser = {
                id: '99',
                name: 'Admin User',
                email: 'admin@crisent.tech',
                role: 'admin',
                avatar: 'https://ui-avatars.com/api/?name=Admin&background=000&color=fff'
             };
        } else {
             newUser = { 
                id: '1', 
                name: 'Alex Morgan', 
                email, 
                role: 'user',
                avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
             };
        }
        
        setUser(newUser);
        localStorage.setItem('crisent_user', JSON.stringify(newUser));
        resolve();
      }, 800);
    });
  };

  const signup = async (name: string, email: string, password?: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newUser: User = { 
            id: '2', 
            name, 
            email, 
            role: 'user',
            avatar: `https://ui-avatars.com/api/?name=${name}&background=0095ff&color=fff` 
        };
        setUser(newUser);
        localStorage.setItem('crisent_user', JSON.stringify(newUser));
        resolve();
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('crisent_user');
  };

  const enrollCourse = (course: Course) => {
    setDashboardData(prev => {
        if (prev.enrolledCourses.find(c => c.id === course.id)) return prev;
        
        const newEnrollment: EnrolledCourse = {
            ...course,
            progress: 0,
            totalLessons: 50,
            completedLessons: 0,
            lastAccessed: 'Just now',
            nextLesson: 'Introduction'
        };
        return {
            ...prev,
            enrolledCourses: [newEnrollment, ...prev.enrolledCourses]
        };
    });
  };

  const addProject = (projectData: Partial<Project>) => {
    setDashboardData(prev => {
        const newProject: Project = {
            id: `PJ-${Math.floor(Math.random() * 10000)}`,
            title: projectData.title || 'New Project',
            service: projectData.service || 'General',
            status: 'Pending',
            progress: 0,
            startDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            dueDate: 'TBD',
            manager: 'Assigned Soon',
            image: `https://picsum.photos/seed/${Math.random()}/100/100`,
            ...projectData
        };
        return {
            ...prev,
            projects: [newProject, ...prev.projects]
        };
    });
  };

  const toggleWishlist = (course: Course) => {
    setDashboardData(prev => {
        const exists = prev.wishlist.find(c => c.id === course.id);
        if (exists) {
            return { ...prev, wishlist: prev.wishlist.filter(c => c.id !== course.id) };
        }
        return { ...prev, wishlist: [...prev.wishlist, course] };
    });
  };
  
  const updateStats = (hours: number) => {
      setDashboardData(prev => ({
          ...prev,
          stats: { ...prev.stats, hoursLearned: prev.stats.hoursLearned + hours }
      }));
  };

  return (
    <AuthContext.Provider value={{ 
        user, 
        dashboardData, 
        login, 
        signup, 
        logout, 
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        enrollCourse,
        addProject,
        toggleWishlist,
        updateStats
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};