import React, { useState } from 'react';
import { Parent, Student } from '../types';
import Modal from './Modal';

interface ParentsProps {
  parents: Parent[];
  setParents: React.Dispatch<React.SetStateAction<Parent[]>>;
  students: Student[];
}

const ParentForm: React.FC<{
    parent: Partial<Parent>;
    students: Student[];
    onSubmit: (parent: Omit<Parent, 'id'>) => void;
    onClose: () => void;
}> = ({ parent, students, onSubmit, onClose }) => {
    const [formData, setFormData] = useState({
        name: parent.name || '',
        email: parent.email || '',
        studentIds: parent.studentIds || []
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleMultiSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const options = e.target.options;
        const value: string[] = [];
        for (let i = 0, l = options.length; i < l; i++) {
            if (options[i].selected) {
                value.push(options[i].value);
            }
        }
        setFormData(prev => ({ ...prev, studentIds: value }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    // Filter students who are not already assigned to another parent
    const availableStudents = students.filter(s => !s.parentId || s.parentId === parent.id);

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
                <label htmlFor="studentIds" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Children</label>
                <select name="studentIds" id="studentIds" multiple value={formData.studentIds} onChange={handleMultiSelectChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-slate-700 h-40">
                    {availableStudents.map(student => <option key={student.id} value={student.id}>{student.name}</option>)}
                </select>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Hold Ctrl (or Cmd on Mac) to select multiple children.</p>
            </div>
            <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Save</button>
            </div>
        </form>
    );
};

const Parents: React.FC<ParentsProps> = ({ parents, setParents, students }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingParent, setEditingParent] = useState<Parent | null>(null);

  const handleAdd = () => {
    setEditingParent(null);
    setIsModalOpen(true);
  };

  const handleEdit = (parent: Parent) => {
    setEditingParent(parent);
    setIsModalOpen(true);
  };

  const handleDelete = (parentId: string) => {
    if (window.confirm('Are you sure you want to delete this parent? This will not delete the linked students.')) {
        setParents(prev => prev.filter(p => p.id !== parentId));
    }
  };
  
  const handleSave = (parentData: Omit<Parent, 'id'>) => {
    if (editingParent) {
        setParents(prev => prev.map(p => p.id === editingParent.id ? { ...p, ...parentData } : p));
    } else {
        const newParent: Parent = { id: `par-${Date.now()}`, ...parentData };
        setParents(prev => [...prev, newParent]);
    }
    setIsModalOpen(false);
    setEditingParent(null);
  };
  
  const getStudentNames = (studentIds: string[]) => {
    return studentIds.map(id => students.find(s => s.id === id)?.name).filter(Boolean).join(', ') || 'No students assigned';
  }

  return (
    <div className="container mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Parents</h2>
        <button onClick={handleAdd} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            Add Parent
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
          <thead className="bg-slate-50 dark:bg-slate-700">
            <tr>
              {['Name', 'Email', 'Children', 'Actions'].map(header => (
                <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
            {parents.map(parent => (
              <tr key={parent.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{parent.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{parent.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-300">{getStudentNames(parent.studentIds)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button onClick={() => handleEdit(parent)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Edit</button>
                  <button onClick={() => handleDelete(parent.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingParent ? 'Edit Parent' : 'Add Parent'}>
        <ParentForm parent={editingParent || {}} students={students} onSubmit={handleSave} onClose={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default Parents;