
import React from 'react';
import { Student, MonthStatus, MONTHS } from '../types';
import { PencilIcon } from './icons/PencilIcon';
import { TrashIcon } from './icons/TrashIcon';

interface StudentCardProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (studentId: string) => void;
}

const getStatusColor = (status: MonthStatus) => {
  switch (status) {
    case MonthStatus.Paid:
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    case MonthStatus.NotPaid:
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    case MonthStatus.Pending:
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  }
};

const StudentCard: React.FC<StudentCardProps> = ({ student, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
      <div className="p-6">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-xs font-semibold text-blue-500 uppercase tracking-wider">رقم التسجيل: {student.id}</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{student.firstName} {student.lastName}</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{student.phone1}</p>
                {student.phone2 && <p className="text-gray-600 dark:text-gray-400">{student.phone2}</p>}
            </div>
            <div className="flex gap-2">
                <button onClick={() => onEdit(student)} className="p-2 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <PencilIcon />
                </button>
                <button onClick={() => onDelete(student.id)} className="p-2 text-gray-500 hover:text-red-600 dark:hover:text-red-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <TrashIcon />
                </button>
            </div>
        </div>

        <div className="mt-6">
          <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">حالة الدفع الشهرية</h4>
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 text-center">
            {MONTHS.map((month) => {
              const monthKey = (month === 'سبتمبر' ? 'september' : month === 'أكتوبر' ? 'october' : month === 'نوفمبر' ? 'november' : month === 'ديسمبر' ? 'december' : month === 'يناير' ? 'january' : month === 'فبراير' ? 'february' : month === 'مارس' ? 'march' : month === 'أبريل' ? 'april' : 'may');
              const status = student.monthlyStatus[monthKey];
              return (
                <div key={month} className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{month}</p>
                  <span className={`mt-1 inline-block text-xs font-bold px-3 py-1 rounded-full ${getStatusColor(status)}`}>
                    {status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
