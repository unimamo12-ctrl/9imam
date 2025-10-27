
import React, { useState, useEffect } from 'react';
import { Student, MonthStatus, MONTHS, MONTH_MAP, MonthKey } from '../types';

interface StudentFormProps {
  studentToEdit: Student | null;
  onSave: (student: Student) => void;
  onCancel: () => void;
  existingIds: string[];
}

const createInitialState = (student: Student | null): Student => {
    if (student) return student;

    const initialMonthlyStatus = MONTHS.reduce((acc, month) => {
        const key = MONTH_MAP[month];
        acc[key] = MonthStatus.NotPaid;
        return acc;
    }, {} as Record<MonthKey, MonthStatus>);

    return {
        id: '',
        firstName: '',
        lastName: '',
        phone1: '',
        phone2: '',
        monthlyStatus: initialMonthlyStatus
    };
}

const StudentForm: React.FC<StudentFormProps> = ({ studentToEdit, onSave, onCancel, existingIds }) => {
  const [student, setStudent] = useState<Student>(createInitialState(studentToEdit));
  const [idError, setIdError] = useState('');

  useEffect(() => {
    setStudent(createInitialState(studentToEdit));
    setIdError('');
  }, [studentToEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStudent(prev => ({ ...prev, [name]: value }));
     if (name === 'id') {
      if (!studentToEdit && existingIds.includes(value)) {
        setIdError('رقم التسجيل هذا موجود بالفعل.');
      } else {
        setIdError('');
      }
    }
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setStudent(prev => ({
      ...prev,
      monthlyStatus: {
        ...prev.monthlyStatus,
        [name as MonthKey]: value as MonthStatus,
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (idError) return;
    onSave(student);
  };

  const isEditing = !!studentToEdit;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 sm:p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        {isEditing ? 'تعديل بيانات الطالب' : 'إضافة طالب جديد'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <label htmlFor="id" className="block text-sm font-medium text-gray-700 dark:text-gray-300">رقم التسجيل</label>
            <input
              type="text"
              name="id"
              id="id"
              value={student.id}
              onChange={handleChange}
              required
              disabled={isEditing}
              className={`mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border ${idError ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${isEditing ? 'bg-gray-100 dark:bg-gray-600 cursor-not-allowed' : ''}`}
            />
            {idError && <p className="mt-2 text-sm text-red-600">{idError}</p>}
          </div>
          <div className="md:col-span-1">
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">الاسم</label>
            <input type="text" name="firstName" id="firstName" value={student.firstName} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div className="md:col-span-1">
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">اللقب</label>
            <input type="text" name="lastName" id="lastName" value={student.lastName} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="phone1" className="block text-sm font-medium text-gray-700 dark:text-gray-300">رقم الهاتف 1</label>
            <input type="tel" name="phone1" id="phone1" value={student.phone1} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="phone2" className="block text-sm font-medium text-gray-700 dark:text-gray-300">رقم الهاتف 2 (اختياري)</label>
            <input type="tel" name="phone2" id="phone2" value={student.phone2} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">حالة الدفع</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {MONTHS.map(month => {
                const monthKey = MONTH_MAP[month];
                return (
                    <div key={monthKey}>
                        <label htmlFor={monthKey} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{month}</label>
                        <select
                        name={monthKey}
                        id={monthKey}
                        value={student.monthlyStatus[monthKey]}
                        onChange={handleStatusChange}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                        <option value={MonthStatus.Paid}>{MonthStatus.Paid}</option>
                        <option value={MonthStatus.NotPaid}>{MonthStatus.NotPaid}</option>
                        <option value={MonthStatus.Pending}>{MonthStatus.Pending}</option>
                        </select>
                    </div>
                );
            })}
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button type="button" onClick={onCancel} className="py-2 px-6 border border-gray-300 dark:border-gray-500 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400">
            إلغاء
          </button>
          <button type="submit" disabled={!!idError} className="py-2 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed">
            {isEditing ? 'حفظ التعديلات' : 'إضافة طالب'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
