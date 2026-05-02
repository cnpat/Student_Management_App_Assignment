import type { ChangeEvent } from 'react';

type FilterBarProps = {
  search: string;
  year: string;
  course: string;
  years: number[];
  courses: string[];
  onSearchChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onCourseChange: (value: string) => void;
};

function FilterBar({ search, year, course, years, courses, onSearchChange, onYearChange, onCourseChange }: FilterBarProps) {
  return (
    <div className="page-card filter-panel">
      <div className="field-group search-group">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onSearchChange(event.target.value)}
          placeholder="Search by name, course or year"
        />
      </div>
      <div className="field-group">
        <label htmlFor="year">Admission Year</label>
        <select id="year" value={year} onChange={(event) => onYearChange(event.target.value)}>
          <option value="">All years</option>
          {years.map((item) => (
            <option key={item} value={item.toString()}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="course">Course</label>
        <select id="course" value={course} onChange={(event) => onCourseChange(event.target.value)}>
          <option value="">All courses</option>
          {courses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterBar;
