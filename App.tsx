import React, { useState } from 'react';
import { Page, Student, Teacher, Course, Parent, AttendanceRecord, GradeRecord, Applicant, Notification, Message } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_STUDENTS, INITIAL_TEACHERS, INITIAL_COURSES, INITIAL_PARENTS, INITIAL_ATTENDANCE, INITIAL_GRADES, INITIAL_APPLICANTS, INITIAL_NOTIFICATIONS, INITIAL_MESSAGES } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Teachers from './components/Teachers';
import Courses from './components/Courses';
import Parents from './components/Parents';
import Admissions from './components/Admissions';
import Academics from './components/Academics';
import ParentPortal from './components/ParentPortal';
import LiveChat from './components/LiveChat';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);
  const [viewMode, setViewMode] = useState<'admin' | 'parent'>('admin');
  const [currentParent, setCurrentParent] = useState<Parent | null>(null);
  const [isParentLoginOpen, setIsParentLoginOpen] = useState(false);

  const [students, setStudents] = useLocalStorage<Student[]>('students', INITIAL_STUDENTS);
  const [teachers, setTeachers] = useLocalStorage<Teacher[]>('teachers', INITIAL_TEACHERS);
  const [courses, setCourses] = useLocalStorage<Course[]>('courses', INITIAL_COURSES);
  const [parents, setParents] = useLocalStorage<Parent[]>('parents', INITIAL_PARENTS);
  const [attendance, setAttendance] = useLocalStorage<AttendanceRecord[]>('attendance', INITIAL_ATTENDANCE);
  const [grades, setGrades] = useLocalStorage<GradeRecord[]>('grades', INITIAL_GRADES);
  const [applicants, setApplicants] = useLocalStorage<Applicant[]>('applicants', INITIAL_APPLICANTS);
  const [notifications, setNotifications] = useLocalStorage<Notification[]>('notifications', INITIAL_NOTIFICATIONS);
  const [messages, setMessages] = useLocalStorage<Message[]>('messages', INITIAL_MESSAGES);

  const handleParentLogin = (parentId: string) => {
    const parent = parents.find(p => p.id === parentId);
    if (parent) {
      setCurrentParent(parent);
      setViewMode('parent');
      setCurrentPage(Page.ParentPortal);
      setIsParentLoginOpen(false);
    }
  };

  const handleLogout = () => {
    setCurrentParent(null);
    setViewMode('admin');
    setCurrentPage(Page.Dashboard);
  }

  const renderAdminContent = () => {
    switch (currentPage) {
      case Page.Dashboard:
        return <Dashboard students={students} teachers={teachers} courses={courses} parents={parents} applicants={applicants} />;
      case Page.Students:
        return <Students students={students} setStudents={setStudents} parents={parents} />;
      case Page.Teachers:
        return <Teachers teachers={teachers} setTeachers={setTeachers} />;
      case Page.Courses:
        return <Courses courses={courses} setCourses={setCourses} teachers={teachers} students={students} />;
      case Page.Parents:
        return <Parents parents={parents} setParents={setParents} students={students} />;
      case Page.Admissions:
        return <Admissions applicants={applicants} setApplicants={setApplicants} setStudents={setStudents} parents={parents} />;
      case Page.Academics:
        return <Academics 
            students={students} 
            courses={courses} 
            setGrades={setGrades} 
            setAttendance={setAttendance}
            setNotifications={setNotifications}
          />;
      case Page.Messaging:
        return <LiveChat
          viewMode="admin"
          teachers={teachers}
          parents={parents}
          messages={messages}
          setMessages={setMessages}
        />;
      default:
        return <Dashboard students={students} teachers={teachers} courses={courses} parents={parents} applicants={applicants} />;
    }
  };
  
  const renderParentContent = () => {
    if (!currentParent) return <div>Please select a parent to view the portal.</div>;
    
    switch (currentPage) {
      case Page.ParentPortal:
        return <ParentPortal 
            parent={currentParent}
            students={students.filter(s => currentParent.studentIds.includes(s.id))}
            courses={courses}
            grades={grades}
            attendance={attendance}
        />;
      case Page.Messaging:
          const parentStudents = students.filter(s => currentParent.studentIds.includes(s.id));
          const studentCourses = courses.filter(c => parentStudents.some(s => c.studentIds.includes(s.id)));
          const teacherIds = [...new Set(studentCourses.map(c => c.teacherId).filter(Boolean))];
          const availableTeachers = teachers.filter(t => teacherIds.includes(t.id));
          
          return <LiveChat
              viewMode="parent"
              currentParent={currentParent}
              teachers={availableTeachers}
              messages={messages}
              setMessages={setMessages}
          />;
      default:
        return <ParentPortal 
            parent={currentParent}
            students={students.filter(s => currentParent.studentIds.includes(s.id))}
            courses={courses}
            grades={grades}
            attendance={attendance}
        />;
    }
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        viewMode={viewMode}
        handleLogout={handleLogout}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
            title={viewMode === 'admin' ? currentPage : `Parent Portal`} 
            viewMode={viewMode}
            onParentViewClick={() => setIsParentLoginOpen(true)}
            currentParent={currentParent}
            notifications={notifications}
            setNotifications={setNotifications}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100 dark:bg-slate-900 p-6">
          {viewMode === 'admin' ? renderAdminContent() : renderParentContent()}
        </main>
      </div>

      <Modal isOpen={isParentLoginOpen} onClose={() => setIsParentLoginOpen(false)} title="Select Parent to Login">
          <div className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">Select a parent profile to view their dedicated portal.</p>
              <select 
                onChange={(e) => handleParentLogin(e.target.value)}
                defaultValue=""
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-200"
              >
                  <option value="" disabled>-- Choose a parent --</option>
                  {parents.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
              </select>
          </div>
      </Modal>
    </div>
  );
};

export default App;