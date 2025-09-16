import React, { useState } from 'react';
import { Applicant, Student, Parent } from '../types';
import Modal from './Modal';

interface AdmissionsProps {
  applicants: Applicant[];
  setApplicants: React.Dispatch<React.SetStateAction<Applicant[]>>;
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  parents: Parent[];
}

interface EnrollmentFormProps {
    applicant: Applicant;
    parents: Parent[];
    onSubmit: (details: { grade: string; parentId: string | null }) => void;
    onClose: () => void;
}

const EnrollmentForm: React.FC<EnrollmentFormProps> = ({ applicant, parents, onSubmit, onClose }) => {
    const [grade, setGrade] = useState('');
    const [parentId, setParentId] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!grade) {
            alert('Please enter a grade.');
            return;
        }
        onSubmit({ grade, parentId });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <p>Complete the enrollment for <strong>{applicant.name}</strong> by providing the remaining details.</p>
            <div>
                <label htmlFor="grade" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Grade</label>
                <input type="text" name="grade" id="grade" value={grade} onChange={(e) => setGrade(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
                <label htmlFor="parentId" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Assign Parent (Optional)</label>
                <select name="parentId" id="parentId" value={parentId || ''} onChange={(e) => setParentId(e.target.value || null)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700">
                    <option value="">Select a parent</option>
                    {parents.map(parent => <option key={parent.id} value={parent.id}>{parent.name}</option>)}
                </select>
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Complete Enrollment</button>
            </div>
        </form>
    );
};

const Admissions: React.FC<AdmissionsProps> = ({ applicants, setApplicants, setStudents, parents }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

    const handleStatusChange = (applicantId: string, status: Applicant['status']) => {
        setApplicants(prev => prev.map(app => app.id === applicantId ? { ...app, status } : app));
    };
    
    const handleEnrollClick = (applicant: Applicant) => {
        setSelectedApplicant(applicant);
        setIsModalOpen(true);
    };

    const handleCompleteEnrollment = (details: { grade: string; parentId: string | null }) => {
        if (!selectedApplicant) return;

        const newStudent: Student = {
            id: `stu-${Date.now()}`,
            name: selectedApplicant.name,
            age: selectedApplicant.age,
            email: selectedApplicant.email,
            grade: details.grade,
            parentId: details.parentId
        };

        setStudents(prev => [...prev, newStudent]);
        handleStatusChange(selectedApplicant.id, 'Enrolled');
        
        setIsModalOpen(false);
        setSelectedApplicant(null);
    };
    
    const getStatusBadge = (status: Applicant['status']) => {
        const baseClasses = 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full';
        switch (status) {
            case 'Pending Verification': return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300`;
            case 'Verified': return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300`;
            case 'Accepted': return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300`;
            case 'Rejected': return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300`;
            case 'Enrolled': return `${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300`;
            default: return `${baseClasses} bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300`;
        }
    };

    const renderActions = (applicant: Applicant) => {
        switch (applicant.status) {
            case 'Pending Verification':
                return (
                    <>
                        <button onClick={() => handleStatusChange(applicant.id, 'Verified')} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Verify</button>
                        <button onClick={() => handleStatusChange(applicant.id, 'Rejected')} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Reject</button>
                    </>
                );
            case 'Verified':
                return (
                    <>
                        <button onClick={() => handleStatusChange(applicant.id, 'Accepted')} className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">Accept</button>
                        <button onClick={() => handleStatusChange(applicant.id, 'Rejected')} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Reject</button>
                    </>
                );
            case 'Accepted':
                 return <button onClick={() => handleEnrollClick(applicant)} className="text-purple-600 hover:text-purple-900 dark:text-purple-400 dark:hover:text-purple-300 font-semibold">Enroll Student</button>
            default:
                return <span className="text-slate-400 dark:text-slate-500 italic">No actions</span>;
        }
    }

    return (
        <div className="container mx-auto">
            <h2 className="text-2xl font-bold mb-6">Admissions Management</h2>
            
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                    <thead className="bg-slate-50 dark:bg-slate-700">
                        <tr>
                            {['Name', 'Email', 'Age', 'Application Date', 'Status', 'Actions'].map(header => (
                                <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
                        {applicants.map(applicant => (
                            <tr key={applicant.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{applicant.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{applicant.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{applicant.age}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{new Date(applicant.applicationDate).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <span className={getStatusBadge(applicant.status)}>{applicant.status}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                                    {renderActions(applicant)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedApplicant && (
                 <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Enroll Applicant: ${selectedApplicant.name}`}>
                    <EnrollmentForm 
                        applicant={selectedApplicant}
                        parents={parents}
                        onSubmit={handleCompleteEnrollment}
                        onClose={() => setIsModalOpen(false)}
                    />
                </Modal>
            )}
        </div>
    );
};

export default Admissions;