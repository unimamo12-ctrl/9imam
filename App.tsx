
import React, { useState, useMemo, useCallback } from 'react';
import { Student, MonthStatus, MONTHS, MONTH_MAP, MonthKey } from './types';
import StudentCard from './components/StudentCard';
import SearchBar from './components/SearchBar';
import StudentForm from './components/StudentForm';
import { UserPlusIcon } from './components/icons/UserPlusIcon';

const initialStudents: Student[] = [
  {
    id: '101',
    firstName: 'أحمد',
    lastName: 'علي',
    phone1: '0912345678',
    monthlyStatus: {
      september: MonthStatus.Paid, october: MonthStatus.Paid, november: MonthStatus.NotPaid,
      december: MonthStatus.Paid, january: MonthStatus.Pending, february: MonthStatus.Paid,
      march: MonthStatus.Paid, april: MonthStatus.NotPaid, may: MonthStatus.Paid,
    }
  },
  {
    id: '102',
    firstName: 'فاطمة',
    lastName: 'محمد',
    phone1: '0987654321',
    phone2: '0911223344',
    monthlyStatus: {
      september: MonthStatus.Paid, october: MonthStatus.Paid, november: MonthStatus.Paid,
      december: MonthStatus.Paid, january: MonthStatus.Paid, february: MonthStatus.Paid,
      march: MonthStatus.Paid, april: MonthStatus.Paid, may: MonthStatus.Paid,
    }
  },
   {
    id: '103',
    firstName: 'خالد',
    lastName: 'حسن',
    phone1: '0955555555',
    monthlyStatus: {
      september: MonthStatus.NotPaid, october: MonthStatus.NotPaid, november: MonthStatus.NotPaid,
      december: MonthStatus.Pending, january: MonthStatus.Paid, february: MonthStatus.Paid,
      march: MonthStatus.Paid, april: MonthStatus.NotPaid, may: MonthStatus.Paid,
    }
  }
];


const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState<Student[]>(students);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleSearch = useCallback(() => {
    if (!searchTerm.trim()) {
      setFilteredStudents(students);
      return;
    }

    const lowercasedFilter = searchTerm.toLowerCase();
    const results = students.filter(student =>
      student.id.toLowerCase().includes(lowercasedFilter) ||
      `${student.firstName} ${student.lastName}`.toLowerCase().includes(lowercasedFilter)
    );
    setFilteredStudents(results);
  }, [searchTerm, students]);
  
  const handleSaveStudent = useCallback((student: Student) => {
    setStudents(prevStudents => {
      const existingStudent = prevStudents.find(s => s.id === student.id);
      let updatedStudents;
      if (existingStudent) {
        updatedStudents = prevStudents.map(s => s.id === student.id ? student : s);
      } else {
        updatedStudents = [...prevStudents, student];
      }
      setFilteredStudents(updatedStudents); // Refresh filtered list
      return updatedStudents;
    });
    setEditingStudent(null);
    setIsFormVisible(false);
  }, []);

  const handleEdit = useCallback((student: Student) => {
    setEditingStudent(student);
    setIsFormVisible(true);
  }, []);
  
  const handleDelete = useCallback((studentId: string) => {
    if (window.confirm('هل أنت متأكد من رغبتك في حذف هذا الطالب؟')) {
       setStudents(prevStudents => {
         const updatedStudents = prevStudents.filter(s => s.id !== studentId);
         setFilteredStudents(updatedStudents);
         return updatedStudents;
       });
    }
  }, []);
  
  const handleAddNew = () => {
    setEditingStudent(null);
    setIsFormVisible(true);
  };

  const handleCancelForm = () => {
    setEditingStudent(null);
    setIsFormVisible(false);
  };

  return (
    <div className="min-h-screen text-gray-800 dark:text-gray-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
            نظام إدارة تسجيل الطلاب
          </h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            إدارة بيانات الطلاب وتتبع المدفوعات بسهولة.
          </p>
        </header>

        <main>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              <SearchBar 
                searchTerm={searchTerm} 
                setSearchTerm={setSearchTerm}
                onSearch={handleSearch}
              />
              <button
                onClick={handleAddNew}
                className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 transition-transform transform hover:scale-105"
              >
                <UserPlusIcon />
                <span>إضافة طالب جديد</span>
              </button>
            </div>
          </div>
          
          {isFormVisible && (
            <div className="mb-8">
                <StudentForm 
                    studentToEdit={editingStudent} 
                    onSave={handleSaveStudent}
                    onCancel={handleCancelForm}
                    existingIds={students.map(s => s.id)}
                />
            </div>
          )}

          {filteredStudents.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredStudents.map(student => (
                <StudentCard 
                  key={student.id} 
                  student={student}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">
                لم يتم العثور على طلاب
              </h3>
              <p className="mt-2 text-gray-500 dark:text-gray-400">
                {searchTerm ? "جرب البحث بعبارة مختلفة." : "قم بإضافة طالب جديد للبدء."}
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
