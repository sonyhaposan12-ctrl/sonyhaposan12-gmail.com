export interface Student {
  id: string;
  name: string;
  age: number;
  grade: string;
  email: string;
  parentId: string | null;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  phone: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  teacherId: string | null;
  studentIds: string[];
}

export interface Parent {
    id: string;
    name: string;
    email: string;
    studentIds: string[];
}

export interface Applicant {
  id: string;
  name: string;
  email: string;
  age: number;
  applicationDate: string; // YYYY-MM-DD
  status: 'Pending Verification' | 'Verified' | 'Rejected' | 'Accepted' | 'Enrolled';
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface AttendanceRecord {
    id: string;
    studentId: string;
    date: string; // YYYY-MM-DD
    status: AttendanceStatus;
}

export interface GradeRecord {
    id: string;
    studentId: string;
    courseId: string;
    assignment: string;
    score: number;
    maxScore: number;
}

export interface Notification {
  id: string;
  parentId: string;
  message: string;
  timestamp: string; // ISO string
  isRead: boolean;
}

export interface Message {
  id: string;
  senderId: string; // Can be a parentId or teacherId
  receiverId: string; // Can be a parentId or teacherId
  text: string;
  timestamp: string; // ISO string
}


export enum Page {
  Dashboard = 'Dashboard',
  Students = 'Students',
  Teachers = 'Teachers',
  Courses = 'Courses',
  Parents = 'Parents',
  Admissions = 'Admissions',
  Academics = 'Academics',
  Messaging = 'Messaging',
  ParentPortal = 'Parent Portal'
}