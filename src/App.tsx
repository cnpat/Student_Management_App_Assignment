import { Route, Routes, Navigate } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext';
import StudentListPage from './pages/StudentListPage';
import StudentFormPage from './pages/StudentFormPage';
import StudentDetailPage from './pages/StudentDetailPage';
import './App.css';

function App() {
  return (
    <StudentProvider>
      <div className="app-shell">
        <header className="app-header">
          <div className="header-inner">
            <div>
              <h1>Student Manager</h1>
              <p className="header-tagline">Track and manage student records with speed and clarity.</p>
            </div>
          </div>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Navigate to="/students" replace />} />
            <Route path="/students" element={<StudentListPage />} />
            <Route path="/students/new" element={<StudentFormPage />} />
            <Route path="/students/:id" element={<StudentDetailPage />} />
            <Route path="/students/:id/edit" element={<StudentFormPage />} />
            <Route path="*" element={<Navigate to="/students" replace />} />
          </Routes>
        </main>
      </div>
    </StudentProvider>
  );
}

export default App;
