import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { sampleStudents } from '../data/sampleStudents';
import type { Student } from '../types';

type StudentContextValue = {
  students: Student[];
  courses: string[];
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, student: Omit<Student, 'id'>) => void;
  deleteStudent: (id: string) => void;
  getStudentById: (id: string) => Student | undefined;
  resetToSampleData: () => void;
};

const StudentContext = createContext<StudentContextValue | undefined>(undefined);

const STORAGE_KEY = 'student-manager-data';

export const StudentProvider: React.FC<React.PropsWithChildren<unknown>> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>(() => {
    if (typeof window === 'undefined') return sampleStudents;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return sampleStudents;
    try {
      const parsed = JSON.parse(saved) as Student[];
      return parsed.length ? parsed : sampleStudents;
    } catch {
      return sampleStudents;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const courses = useMemo(
    () => Array.from(new Set(students.map((student) => student.course))).sort(),
    [students]
  );

  const addStudent = (student: Omit<Student, 'id'>) => {
    setStudents((current) => [
      ...current,
      { ...student, id: `student-${Date.now()}` },
    ]);
  };

  const updateStudent = (id: string, student: Omit<Student, 'id'>) => {
    setStudents((current) => current.map((item) => (item.id === id ? { ...item, ...student } : item)));
  };

  const deleteStudent = (id: string) => {
    setStudents((current) => current.filter((item) => item.id !== id));
  };

  const getStudentById = (id: string) => students.find((item) => item.id === id);

  const resetToSampleData = () => {
    setStudents(sampleStudents);
  };

  return (
    <StudentContext.Provider value={{ students, courses, addStudent, updateStudent, deleteStudent, getStudentById, resetToSampleData }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudentContext = (): StudentContextValue => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudentContext must be used inside StudentProvider');
  }
  return context;
};
