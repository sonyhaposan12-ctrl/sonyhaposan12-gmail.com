import React, { useState } from 'react';
import { Course, Teacher, Student } from '../types';
import Modal from './Modal';

interface CoursesProps {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  teachers: Teacher[];
  students: Student[];
}

interface CourseFormProps {
    course: Partial<Course>;
    teachers: Teacher[];
    students: Student[];
    onSubmit: (course: Omit<Course, 'id'>) => void;
    onClose: () => void;
}

const CourseForm: React.FC<CourseFormProps> = ({ course, teachers, students, onSubmit, onClose }) => {
    const [formData, setFormData] = useState({
        name: course.name || '',
        code: course.code || '',
        teacherId: course.teacherId || null,
        studentIds: course.studentIds || []
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };
    
    const handleTeacherChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, teacherId: e.target.value || null }));
    }

    const handleStudentMultiSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedIds = Array.from(e.target.selectedOptions, option => option.value);
        setFormData(prev => ({ ...prev, studentIds: selectedIds }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Course Name</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
                <label htmlFor="code" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Course Code</label>
                <input type="text" name="code" id="code" value={formData.code} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
             <div>
                <label htmlFor="teacherId" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Teacher</label>
                <select name="teacherId" id="teacherId" value={formData.teacherId || ''} onChange={handleTeacherChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700">
                    <option value="">No Teacher Assigned</option>
                    {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="studentIds" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Enroll Students</label>
                <select name="studentIds" id="studentIds" multiple value={formData.studentIds} onChange={handleStudentMultiSelect} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700 h-40">
                    {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                 <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Hold Ctrl (or Cmd on Mac) to select multiple students.</p>
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Save</button>
            </div>
        </form>
    );
};


const Courses: React.FC<CoursesProps> = ({ courses, setCourses, teachers, students }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);

    const handleAdd = () => {
        setEditingCourse(null);
        setIsModalOpen(true);
    };

    const handleEdit = (course: Course) => {
        setEditingCourse(course);
        setIsModalOpen(true);
    };

    const handleDelete = (courseId: string) => {
        if(window.confirm('Are you sure you want to delete this course?')) {
            setCourses(prev => prev.filter(c => c.id !== courseId));
        }
    };

    const handleSave = (courseData: Omit<Course, 'id'>) => {
        if(editingCourse) {
            setCourses(prev => prev.map(c => c.id === editingCourse.id ? {...c, ...courseData} : c));
        } else {
            const newCourse: Course = { id: `cou-${Date.now()}`, ...courseData };
            setCourses(prev => [...prev, newCourse]);
        }
        setIsModalOpen(false);
        setEditingCourse(null);
    };

    const getTeacherName = (teacherId: string | null) => {
        if (!teacherId) return 'N/A';
        return teachers.find(t => t.id === teacherId)?.name || 'Unknown';
    }

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Courses</h2>
                <button onClick={handleAdd} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                    Add Course
                </button>
            </div>

            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                    <thead className="bg-slate-50 dark:bg-slate-700">
                        <tr>
                            {['Course Name', 'Code', 'Teacher', 'Enrolled Students', 'Actions'].map(header => (
                                <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                        {courses.map(course => (
                            <tr key={course.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{course.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{course.code}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{getTeacherName(course.teacherId)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{course.studentIds.length}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                    <button onClick={() => handleEdit(course)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Edit</button>
                                    <button onClick={() => handleDelete(course.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingCourse ? 'Edit Course' : 'Add Course'}>
                <CourseForm 
                    course={editingCourse || {}} 
                    teachers={teachers}
                    students={students}
                    onSubmit={handleSave} 
                    onClose={() => setIsModalOpen(false)} 
                />
            </Modal>
        </div>
    );
};

export default Courses;