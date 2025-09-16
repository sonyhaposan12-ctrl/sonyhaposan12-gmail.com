import { Student, Teacher, Course, Parent, AttendanceRecord, GradeRecord, Applicant, Notification, Message } from './types';

export const INITIAL_PARENTS: Parent[] = [
    { id: 'par-1', name: 'John & Jane Doe', email: 'doe.family@example.com', studentIds: ['stu-1', 'stu-3'] },
    { id: 'par-2', name: 'Peter Jones', email: 'peter.j@example.com', studentIds: ['stu-2'] },
    { id: 'par-3', name: 'Mary Prince', email: 'mary.p@example.com', studentIds: ['stu-4'] },
];

export const INITIAL_STUDENTS: Student[] = [
  { id: 'stu-1', name: 'Alice Johnson', age: 16, grade: '10', email: 'alice.j@example.com', parentId: 'par-1' },
  { id: 'stu-2', name: 'Bob Smith', age: 17, grade: '11', email: 'bob.s@example.com', parentId: 'par-2' },
  { id: 'stu-3', name: 'Charlie Brown', age: 15, grade: '9', email: 'charlie.b@example.com', parentId: 'par-1' },
  { id: 'stu-4', name: 'Diana Prince', age: 18, grade: '12', email: 'diana.p@example.com', parentId: 'par-3' },
];

export const INITIAL_TEACHERS: Teacher[] = [
  { id: 'tea-1', name: 'Mr. Alan Turing', subject: 'Computer Science', email: 'alan.t@example.com', phone: '123-456-7890' },
  { id: 'tea-2', name: 'Ms. Ada Lovelace', subject: 'Mathematics', email: 'ada.l@example.com', phone: '234-567-8901' },
  { id: 'tea-3', name: 'Dr. Marie Curie', subject: 'Physics & Chemistry', email: 'marie.c@example.com', phone: '345-678-9012' },
];

export const INITIAL_COURSES: Course[] = [
  { id: 'cou-1', name: 'Introduction to Programming', code: 'CS101', teacherId: 'tea-1', studentIds: ['stu-1', 'stu-2'] },
  { id: 'cou-2', name: 'Advanced Algebra', code: 'MATH201', teacherId: 'tea-2', studentIds: ['stu-1', 'stu-3', 'stu-4'] },
  { id: 'cou-3', name: 'Quantum Mechanics', code: 'PHY301', teacherId: 'tea-3', studentIds: ['stu-2', 'stu-4'] },
  { id: 'cou-4', name: 'Data Structures', code: 'CS202', teacherId: 'tea-1', studentIds: [] },
];

export const INITIAL_APPLICANTS: Applicant[] = [
  { id: 'app-1', name: 'Emily White', email: 'emily.w@example.com', age: 15, applicationDate: '2023-10-20', status: 'Pending Verification' },
  { id: 'app-2', name: 'James Green', email: 'james.g@example.com', age: 16, applicationDate: '2023-10-21', status: 'Verified' },
  { id: 'app-3', name: 'Sophia Black', email: 'sophia.b@example.com', age: 14, applicationDate: '2023-10-22', status: 'Accepted' },
  { id: 'app-4', name: 'Daniel Gray', email: 'daniel.g@example.com', age: 17, applicationDate: '2023-10-23', status: 'Rejected' },
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
    { id: 'att-1', studentId: 'stu-1', date: '2023-10-26', status: 'Present' },
    { id: 'att-2', studentId: 'stu-1', date: '2023-10-25', status: 'Present' },
    { id: 'att-3', studentId: 'stu-1', date: '2023-10-24', status: 'Late' },
    { id: 'att-4', studentId: 'stu-2', date: '2023-10-26', status: 'Present' },
    { id: 'att-5', studentId: 'stu-2', date: '2023-10-25', status: 'Absent' },
    { id: 'att-6', studentId: 'stu-3', date: '2023-10-26', status: 'Present' },
];

export const INITIAL_GRADES: GradeRecord[] = [
    { id: 'grd-1', studentId: 'stu-1', courseId: 'cou-1', assignment: 'Homework 1', score: 9, maxScore: 10 },
    { id: 'grd-2', studentId: 'stu-1', courseId: 'cou-1', assignment: 'Midterm Exam', score: 85, maxScore: 100 },
    { id: 'grd-3', studentId: 'stu-1', courseId: 'cou-2', assignment: 'Quiz 1', score: 18, maxScore: 20 },
    { id: 'grd-4', studentId: 'stu-2', courseId: 'cou-1', assignment: 'Homework 1', score: 7, maxScore: 10 },
    { id: 'grd-5', studentId: 'stu-2', courseId: 'cou-3', assignment: 'Lab Report', score: 92, maxScore: 100 },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [];
export const INITIAL_MESSAGES: Message[] = [];