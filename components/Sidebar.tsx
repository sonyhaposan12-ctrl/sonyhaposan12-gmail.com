import React from 'react';
import { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  viewMode: 'admin' | 'parent';
  handleLogout: () => void;
}

const NavItem: React.FC<{
  page: Page;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  icon: JSX.Element;
  label: string;
}> = ({ page, currentPage, setCurrentPage, icon, label }) => (
  <li>
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        setCurrentPage(page);
      }}
      className={`flex items-center p-2 text-base font-normal rounded-lg transition-colors duration-150
        ${currentPage === page
          ? 'bg-indigo-600 text-white dark:bg-indigo-500'
          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
        }`}
    >
      {icon}
      <span className="ml-3">{label}</span>
    </a>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, viewMode, handleLogout }) => {
  const adminNavItems = [
    { page: Page.Dashboard, label: 'Dashboard', icon: <DashboardIcon /> },
    { page: Page.Students, label: 'Students', icon: <StudentsIcon /> },
    { page: Page.Teachers, label: 'Teachers', icon: <TeachersIcon /> },
    { page: Page.Courses, label: 'Courses', icon: <CoursesIcon /> },
    { page: Page.Parents, label: 'Parents', icon: <ParentsIcon /> },
    { page: Page.Admissions, label: 'Admissions', icon: <AdmissionsIcon /> },
    { page: Page.Academics, label: 'Academics', icon: <AcademicsIcon /> },
    { page: Page.Messaging, label: 'Messaging', icon: <ChatIcon /> },
  ];
  
  const parentNavItems = [
    { page: Page.ParentPortal, label: 'My Children', icon: <StudentsIcon /> },
    { page: Page.Messaging, label: 'Messaging', icon: <ChatIcon /> },
  ];

  const navItems = viewMode === 'admin' ? adminNavItems : parentNavItems;

  return (
    <aside className="w-64" aria-label="Sidebar">
      <div className="h-full px-3 py-4 overflow-y-auto bg-white dark:bg-slate-800 shadow-lg flex flex-col">
        <div className="flex items-center pl-2.5 mb-5">
            <svg className="w-8 h-8 mr-2 text-indigo-600 dark:text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-5.247-8.991l10.494 0M4.753 12l14.494 0"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21a9 9 0 100-18 9 9 0 000 18z"></path></svg>
          <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">EduManage</span>
        </div>
        <ul className="space-y-2 flex-grow">
          {navItems.map(item => (
            <NavItem key={item.page} {...item} currentPage={currentPage} setCurrentPage={setCurrentPage} />
          ))}
        </ul>
         {viewMode === 'parent' && (
            <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-700">
                 <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); handleLogout(); }}
                    className="flex items-center p-2 text-base font-normal rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                    <LogoutIcon />
                    <span className="ml-3">Exit Parent View</span>
                </a>
            </div>
         )}
      </div>
    </aside>
  );
};

const DashboardIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>;
const StudentsIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>;
const TeachersIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015.5-4.93a6.97 6.97 0 00-1.5 4.33A6.97 6.97 0 009 16c0 .34.024.673.07 1H1v-1a5 5 0 015-5z"></path></svg>;
const CoursesIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443-.29 3.5-.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"></path></svg>;
const ParentsIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path></svg>;
const AdmissionsIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>;
const AcademicsIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-5.247-8.991l10.494 0M4.753 12l14.494 0"></path><path d="M12 18.75V21m-2.625-7.5H12m2.625 0H12m0 0V15m0-9v2.25m0 0a9 9 0 100 11.25 9 9 0 000-11.25z"></path></svg>
const LogoutIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V5.414l7.293 7.293a1 1 0 001.414-1.414L5.414 4H15a1 1 0 100-2H4a1 1 0 00-1 1z" clipRule="evenodd"></path></svg>;
const ChatIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>;


export default Sidebar;