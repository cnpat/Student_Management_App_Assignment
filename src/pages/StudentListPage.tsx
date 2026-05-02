import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudentContext } from '../context/StudentContext';
import FilterBar from '../components/FilterBar';
import StudentTable from '../components/StudentTable';

const PAGE_SIZE = 5;

function StudentListPage() {
  const navigate = useNavigate();
  const { students, courses, deleteStudent, resetToSampleData } = useStudentContext();
  const [search, setSearch] = useState('');
  const [year, setYear] = useState('');
  const [course, setCourse] = useState('');
  const [sortField, setSortField] = useState<'name' | 'admissionYear'>('name');
  const [currentPage, setCurrentPage] = useState(1);

  const admissionYears = useMemo(
    () => Array.from(new Set(students.map((item) => item.admissionYear))).sort((a, b) => b - a),
    [students]
  );

  const filteredStudents = useMemo(() => {
    return students
      .filter((student) => {
        const searchLower = search.trim().toLowerCase();
        const matchesText =
          searchLower === '' ||
          student.name.toLowerCase().includes(searchLower) ||
          student.course.toLowerCase().includes(searchLower) ||
          student.admissionYear.toString().includes(searchLower);
        const matchesYear = !year || student.admissionYear.toString() === year;
        const matchesCourse = !course || student.course === course;
        return matchesText && matchesYear && matchesCourse;
      })
      .sort((a, b) => {
        if (sortField === 'name') return a.name.localeCompare(b.name);
        return a.admissionYear - b.admissionYear;
      });
  }, [students, search, year, course, sortField]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const paginatedStudents = filteredStudents.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleDelete = (id: string) => {
    const student = students.find((item) => item.id === id);
    if (!student) return;
    const confirmed = window.confirm(`Delete ${student.name}? This action cannot be undone.`);
    if (confirmed) {
      deleteStudent(id);
    }
  };

  return (
    <div className="page-card">
      <div className="flex-row controls-row" style={{ marginBottom: '1rem' }}>
        <div>
          <h2>Student List</h2>
          <p>Use the search bar, filters, sorting, and pagination to manage the student records.</p>
        </div>
        <div className="flex-row" style={{ gap: '0.75rem' }}>
          <button className="secondary-button" type="button" onClick={() => resetToSampleData()}>
            Reset Data
          </button>
          <button className="primary-button" type="button" onClick={() => navigate('/students/new')}>
            Add Student
          </button>
        </div>
      </div>

      <FilterBar
        search={search}
        year={year}
        course={course}
        years={admissionYears}
        courses={courses}
        onSearchChange={(value) => {
          setSearch(value);
          setCurrentPage(1);
        }}
        onYearChange={(value) => {
          setYear(value);
          setCurrentPage(1);
        }}
        onCourseChange={(value) => {
          setCourse(value);
          setCurrentPage(1);
        }}
      />

      <div className="page-card controls-row" style={{ marginBottom: '1rem' }}>
        <div className="field-group" style={{ minWidth: '220px' }}>
          <label htmlFor="sort">Sort by</label>
          <select id="sort" value={sortField} onChange={(event) => setSortField(event.target.value as 'name' | 'admissionYear')}>
            <option value="name">Name</option>
            <option value="admissionYear">Admission Year</option>
          </select>
        </div>
        <p>{filteredStudents.length} student{filteredStudents.length === 1 ? '' : 's'} found</p>
      </div>

      <StudentTable
        students={paginatedStudents}
        onView={(id) => navigate(`/students/${id}`)}
        onEdit={(id) => navigate(`/students/${id}/edit`)}
        onDelete={handleDelete}
      />

      <div className="pager">
        <button className="secondary-button" type="button" disabled={currentPage <= 1} onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}>
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button className="secondary-button" type="button" disabled={currentPage >= totalPages} onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}>
          Next
        </button>
      </div>
    </div>
  );
}

export default StudentListPage;
