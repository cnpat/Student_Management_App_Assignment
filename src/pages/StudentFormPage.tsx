import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStudentContext } from '../context/StudentContext';
import type { StudentFormValues } from '../types';

const initialValues: StudentFormValues = {
  name: '',
  gender: 'Male',
  dob: '',
  admissionYear: new Date().getFullYear(),
  course: 'Computer Science',
  address: { street: '', city: '', state: '', postalCode: '' },
  phone: '',
  email: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9]{10}$/;
const postalPattern = /^[0-9]{5,6}$/;

function StudentFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addStudent, updateStudent, getStudentById, courses } = useStudentContext();
  const [values, setValues] = useState<StudentFormValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const student = useMemo(() => (id ? getStudentById(id) : undefined), [id, getStudentById]);

  useEffect(() => {
    if (student) {
      setValues(student);
    }
  }, [student]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!values.name.trim()) nextErrors.name = 'Name is required.';
    if (!values.dob) nextErrors.dob = 'Date of birth is required.';
    if (!values.course.trim()) nextErrors.course = 'Course is required.';
    if (!values.address.street.trim()) nextErrors.street = 'Street is required.';
    if (!values.address.city.trim()) nextErrors.city = 'City is required.';
    if (!values.address.state.trim()) nextErrors.state = 'State is required.';
    if (!postalPattern.test(values.address.postalCode)) nextErrors.postalCode = 'Postal code should have 5 or 6 digits.';
    if (!emailPattern.test(values.email)) nextErrors.email = 'Email is invalid.';
    if (!phonePattern.test(values.phone)) nextErrors.phone = 'Phone must be 10 digits.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field: keyof StudentFormValues, value: string) => {
    setValues((current) => {
      if (field === 'admissionYear') {
        return { ...current, admissionYear: Number(value) } as StudentFormValues;
      }
      return { ...current, [field]: value } as StudentFormValues;
    });
  };

  const handleAddressChange = (field: keyof StudentFormValues['address'], value: string) => {
    setValues((current) => ({ ...current, address: { ...current.address, [field]: value } }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    if (id && student) {
      updateStudent(id, values);
    } else {
      addStudent(values);
    }

    navigate('/students');
  };

  return (
    <div className="page-card">
      <div className="flex-row controls-row" style={{ marginBottom: '1rem' }}>
        <div>
          <h2>{id ? 'Edit Student' : 'Add Student'}</h2>
          <p>Fill in the student details below and submit to save the record.</p>
        </div>
        <button className="secondary-button" type="button" onClick={() => navigate('/students')}>
          Back to List
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="field-group">
          <label htmlFor="name">Name</label>
          <input id="name" value={values.name} onChange={(event) => handleChange('name', event.target.value)} />
          {errors.name && <div className="error-text">{errors.name}</div>}
        </div>

        <div className="field-group">
          <label htmlFor="gender">Gender</label>
          <select id="gender" value={values.gender} onChange={(event) => handleChange('gender', event.target.value)}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="dob">Date of Birth</label>
          <input id="dob" type="date" value={values.dob} onChange={(event) => handleChange('dob', event.target.value)} />
          {errors.dob && <div className="error-text">{errors.dob}</div>}
        </div>

        <div className="field-group">
          <label htmlFor="admissionYear">Year of Admission</label>
          <input
            id="admissionYear"
            type="number"
            min="2000"
            max={new Date().getFullYear()}
            value={values.admissionYear}
            onChange={(event) => handleChange('admissionYear', event.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="course">Course</label>
          <select id="course" value={values.course} onChange={(event) => handleChange('course', event.target.value)}>
            {[...new Set([...courses, 'Computer Science', 'Business Management', 'Electronics', 'Psychology'])].map((courseOption) => (
              <option key={courseOption} value={courseOption}>
                {courseOption}
              </option>
            ))}
          </select>
          {errors.course && <div className="error-text">{errors.course}</div>}
        </div>

        <div className="field-group">
          <label htmlFor="phone">Phone</label>
          <input id="phone" value={values.phone} onChange={(event) => handleChange('phone', event.target.value)} />
          {errors.phone && <div className="error-text">{errors.phone}</div>}
        </div>

        <div className="field-group">
          <label htmlFor="email">Email</label>
          <input id="email" value={values.email} onChange={(event) => handleChange('email', event.target.value)} />
          {errors.email && <div className="error-text">{errors.email}</div>}
        </div>

        <div className="field-group">
          <label htmlFor="street">Street</label>
          <input id="street" value={values.address.street} onChange={(event) => handleAddressChange('street', event.target.value)} />
          {errors.street && <div className="error-text">{errors.street}</div>}
        </div>

        <div className="field-group">
          <label htmlFor="city">City</label>
          <input id="city" value={values.address.city} onChange={(event) => handleAddressChange('city', event.target.value)} />
          {errors.city && <div className="error-text">{errors.city}</div>}
        </div>

        <div className="field-group">
          <label htmlFor="state">State</label>
          <input id="state" value={values.address.state} onChange={(event) => handleAddressChange('state', event.target.value)} />
          {errors.state && <div className="error-text">{errors.state}</div>}
        </div>

        <div className="field-group">
          <label htmlFor="postalCode">Postal Code</label>
          <input id="postalCode" value={values.address.postalCode} onChange={(event) => handleAddressChange('postalCode', event.target.value)} />
          {errors.postalCode && <div className="error-text">{errors.postalCode}</div>}
        </div>

        <div className="field-group" style={{ gridColumn: 'span 2' }}>
          <button className="primary-button" type="submit">
            Save Student
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentFormPage;
