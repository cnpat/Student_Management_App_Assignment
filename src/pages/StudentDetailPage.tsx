import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStudentContext } from '../context/StudentContext';

function StudentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudentById } = useStudentContext();
  const student = useMemo(() => (id ? getStudentById(id) : undefined), [id, getStudentById]);

  if (!student) {
    return (
      <div className="page-card">
        <h2>Student Not Found</h2>
        <p>The requested student does not exist or has been removed.</p>
        <button className="secondary-button" type="button" onClick={() => navigate('/students')}>
          Back to List
        </button>
      </div>
    );
  }

  return (
    <div className="page-card">
      <div className="flex-row controls-row" style={{ marginBottom: '1rem' }}>
        <div>
          <h2>{student.name}</h2>
          <p>View the full student profile and choose whether to edit the record.</p>
        </div>
        <div className="flex-row" style={{ gap: '0.75rem' }}>
          <button className="secondary-button" type="button" onClick={() => navigate('/students')}>
            Back
          </button>
          <button className="primary-button" type="button" onClick={() => navigate(`/students/${student.id}/edit`)}>
            Edit
          </button>
        </div>
      </div>

      <div className="student-detail-row">
        <dl>
          <dt>Name</dt>
          <dd>{student.name}</dd>
          <dt>Gender</dt>
          <dd>{student.gender}</dd>
          <dt>Date of Birth</dt>
          <dd>{student.dob}</dd>
          <dt>Admission Year</dt>
          <dd>{student.admissionYear}</dd>
          <dt>Course</dt>
          <dd>{student.course}</dd>
        </dl>
        <dl>
          <dt>Phone</dt>
          <dd>{student.phone}</dd>
          <dt>Email</dt>
          <dd>{student.email}</dd>
          <dt>Street</dt>
          <dd>{student.address.street}</dd>
          <dt>City</dt>
          <dd>{student.address.city}</dd>
          <dt>State</dt>
          <dd>{student.address.state}</dd>
          <dt>Postal Code</dt>
          <dd>{student.address.postalCode}</dd>
        </dl>
      </div>
    </div>
  );
}

export default StudentDetailPage;
