import React, { useState } from 'react';
import { Student, Course, GradeRecord, AttendanceRecord, Notification, AttendanceStatus } from '../types';

interface AcademicsProps {
  students: Student[];
  courses: Course[];
  setGrades: React.Dispatch<React.SetStateAction<GradeRecord[]>>;
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

const Academics: React.FC<AcademicsProps> = ({ students, courses, setGrades, setAttendance, setNotifications }) => {
  const [activeTab, setActiveTab] = useState<'grades' | 'attendance'>('grades');

  // State for Add Grade form
  const [gradeStudentId, setGradeStudentId] = useState('');
  const [gradeCourseId, setGradeCourseId] = useState('');
  const [assignment, setAssignment] = useState('');
  const [score, setScore] = useState('');
  const [maxScore, setMaxScore] = useState('');
  
  // State for Add Attendance form
  const [attStudentId, setAttStudentId] = useState('');
  const [attDate, setAttDate] = useState(new Date().toISOString().split('T')[0]);
  const [attStatus, setAttStatus] = useState<AttendanceStatus>('Present');

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === gradeStudentId);
    if (!student || !gradeCourseId || !assignment || !score || !maxScore) {
        alert("Please fill out all grade fields.");
        return;
    }

    const newGrade: GradeRecord = {
        id: `grd-${Date.now()}`,
        studentId: gradeStudentId,
        courseId: gradeCourseId,
        assignment,
        score: parseFloat(score),
        maxScore: parseFloat(maxScore),
    };

    setGrades(prev => [...prev, newGrade]);
    
    // Create notification if parent exists
    if (student.parentId) {
        const course = courses.find(c => c.id === gradeCourseId);
        const newNotification: Notification = {
            id: `notif-${Date.now()}`,
            parentId: student.parentId,
            message: `A new grade for ${student.name} was added in ${course?.name || 'a course'}: ${assignment}.`,
            timestamp: new Date().toISOString(),
            isRead: false,
        };
        setNotifications(prev => [...prev, newNotification]);
    }

    // Reset form
    setGradeStudentId('');
    setGradeCourseId('');
    setAssignment('');
    setScore('');
    setMaxScore('');
  };
  
  const handleAddAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id === attStudentId);
    if (!student || !attDate || !attStatus) {
        alert("Please fill out all attendance fields.");
        return;
    }
    
    const newAttendance: AttendanceRecord = {
        id: `att-${Date.now()}`,
        studentId: attStudentId,
        date: attDate,
        status: attStatus,
    };

    setAttendance(prev => [...prev, newAttendance]);
    
    // Create notification if absent or late and parent exists
    if ((attStatus === 'Absent' || attStatus === 'Late') && student.parentId) {
        const newNotification: Notification = {
            id: `notif-${Date.now()}`,
            parentId: student.parentId,
            message: `${student.name} was marked ${attStatus.toLowerCase()} on ${new Date(attDate).toLocaleDateString()}.`,
            timestamp: new Date().toISOString(),
            isRead: false,
        };
        setNotifications(prev => [...prev, newNotification]);
    }

    // Reset form
    setAttStudentId('');
    setAttDate(new Date().toISOString().split('T')[0]);
    setAttStatus('Present');
  }

  const studentCourses = courses.filter(c => c.studentIds.includes(gradeStudentId));

  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-bold mb-6">Academics Management</h2>
      <div className="border-b border-slate-200 dark:border-slate-700">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button onClick={() => setActiveTab('grades')} className={`${activeTab === 'grades' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Manage Grades</button>
          <button onClick={() => setActiveTab('attendance')} className={`${activeTab === 'attendance' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Manage Attendance</button>
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'grades' && (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Add New Grade</h3>
            <form onSubmit={handleAddGrade} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="gradeStudentId" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Student</label>
                <select id="gradeStudentId" value={gradeStudentId} onChange={e => setGradeStudentId(e.target.value)} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700">
                  <option value="">-- Select Student --</option>
                  {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="gradeCourseId" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Course</label>
                <select id="gradeCourseId" value={gradeCourseId} onChange={e => setGradeCourseId(e.target.value)} required disabled={!gradeStudentId} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700 disabled:bg-slate-200 dark:disabled:bg-slate-700/50">
                  <option value="">-- Select Course --</option>
                  {studentCourses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
               <div>
                <label htmlFor="assignment" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Assignment Name</label>
                <input type="text" id="assignment" value={assignment} onChange={e => setAssignment(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div>
                <label htmlFor="score" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Score</label>
                <input type="number" id="score" value={score} onChange={e => setScore(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div>
                <label htmlFor="maxScore" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Max Score</label>
                <input type="number" id="maxScore" value={maxScore} onChange={e => setMaxScore(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div className="md:col-span-2 text-right">
                <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Add Grade</button>
              </div>
            </form>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Record Attendance</h3>
            <form onSubmit={handleAddAttendance} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label htmlFor="attStudentId" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Student</label>
                    <select id="attStudentId" value={attStudentId} onChange={e => setAttStudentId(e.target.value)} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700">
                        <option value="">-- Select Student --</option>
                        {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="attDate" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Date</label>
                    <input type="date" id="attDate" value={attDate} onChange={e => setAttDate(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"/>
                </div>
                <div>
                    <label htmlFor="attStatus" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Status</label>
                    <select id="attStatus" value={attStatus} onChange={e => setAttStatus(e.target.value as AttendanceStatus)} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700">
                        <option>Present</option>
                        <option>Absent</option>
                        <option>Late</option>
                    </select>
                </div>
                <div className="md:col-span-3 text-right">
                    <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Record Attendance</button>
                </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Academics;