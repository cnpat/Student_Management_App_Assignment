import type { Student } from '../types';

type StudentTableProps = {
  students: Student[];
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

function StudentTable({ students, onView, onEdit, onDelete }: StudentTableProps) {
  return (
    <div className="table-container page-card">
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Admission Year</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>
                <span className="badge course-badge">{student.course}</span>
              </td>
              <td>{student.admissionYear}</td>
              <td>{student.phone}</td>
              <td>{student.email}</td>
              <td className="actions-cell">
                <button className="action-button view-button" type="button" onClick={() => onView(student.id)}>
                  View
                </button>
                <button className="action-button edit-button" type="button" onClick={() => onEdit(student.id)}>
                  Edit
                </button>
                <button className="action-button delete-button" type="button" onClick={() => onDelete(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
