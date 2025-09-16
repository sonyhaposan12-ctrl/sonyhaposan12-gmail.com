import React, { useState, useEffect, useMemo } from 'react';
import { Parent, Student, Course, GradeRecord, AttendanceRecord, AttendanceStatus } from '../types';

interface ParentPortalProps {
    parent: Parent;
    students: Student[];
    courses: Course[];
    grades: GradeRecord[];
    attendance: AttendanceRecord[];
}

const ParentPortal: React.FC<ParentPortalProps> = ({ parent, students, courses, grades, attendance }) => {
    const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'grades' | 'attendance'>('grades');

    useEffect(() => {
        if (students.length > 0 && !selectedChildId) {
            setSelectedChildId(students[0].id);
        }
    }, [students, selectedChildId]);
    
    const selectedChild = useMemo(() => students.find(s => s.id === selectedChildId), [students, selectedChildId]);

    const childGrades = useMemo(() => grades.filter(g => g.studentId === selectedChildId)
        .map(grade => ({
            ...grade,
            courseName: courses.find(c => c.id === grade.courseId)?.name || 'Unknown Course'
        })), [grades, selectedChildId, courses]);
        
    const childAttendance = useMemo(() => attendance
        .filter(a => a.studentId === selectedChildId)
        .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()), [attendance, selectedChildId]);

    const getStatusColor = (status: AttendanceStatus) => {
        switch(status) {
            case 'Present': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
            case 'Absent': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
            case 'Late': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
            default: return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
        }
    }

    if (!parent) {
        return <div>Loading...</div>;
    }

    return (
        <div className="container mx-auto">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg mb-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome, {parent.name}</h2>
                        <p className="text-slate-600 dark:text-slate-400">Viewing academic records for your children.</p>
                    </div>
                    {students.length > 1 && (
                         <div className="mt-4 sm:mt-0">
                            <label htmlFor="child-select" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Select Child:</label>
                            <select 
                                id="child-select"
                                value={selectedChildId || ''}
                                onChange={(e) => setSelectedChildId(e.target.value)}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700"
                            >
                                {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                    )}
                </div>
            </div>

            {selectedChild ? (
                <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">Details for {selectedChild.name}</h3>
                    <div className="border-b border-slate-200 dark:border-slate-700">
                        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                            <button onClick={() => setActiveTab('grades')} className={`${activeTab === 'grades' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Grades</button>
                            <button onClick={() => setActiveTab('attendance')} className={`${activeTab === 'attendance' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Attendance</button>
                        </nav>
                    </div>
                    
                    <div className="mt-6 overflow-x-auto">
                       {activeTab === 'grades' && (
                           <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                               <thead className="bg-slate-50 dark:bg-slate-700">
                                   <tr>
                                       <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Course</th>
                                       <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Assignment</th>
                                       <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Score</th>
                                   </tr>
                               </thead>
                               <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                                    {childGrades.length > 0 ? childGrades.map(grade => (
                                        <tr key={grade.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{grade.courseName}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{grade.assignment}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{grade.score} / {grade.maxScore} ({((grade.score/grade.maxScore)*100).toFixed(1)}%)</td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan={3} className="text-center py-4">No grades recorded yet.</td></tr>
                                    )}
                               </tbody>
                           </table>
                       )}
                       {activeTab === 'attendance' && (
                           <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                               <thead className="bg-slate-50 dark:bg-slate-700">
                                   <tr>
                                       <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                                       <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                                   </tr>
                               </thead>
                               <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                                   {childAttendance.length > 0 ? childAttendance.map(att => (
                                       <tr key={att.id}>
                                           <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{new Date(att.date).toLocaleDateString()}</td>
                                           <td className="px-6 py-4 whitespace-nowrap text-sm">
                                               <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(att.status)}`}>
                                                   {att.status}
                                               </span>
                                           </td>
                                       </tr>
                                   )) : (
                                       <tr><td colSpan={2} className="text-center py-4">No attendance records found.</td></tr>
                                   )}
                               </tbody>
                           </table>
                       )}
                    </div>

                </div>
            ) : <p>Please select a child to view their details.</p>}
        </div>
    );
};

export default ParentPortal;