// frontend/src/App.tsx

import Dashboard from './pages/Dashboard';
import PatientsPage from './pages/PatientsPage';
import Login from './pages/Login';
import './App.css';

function App() {
  const isAuthenticated = localStorage.getItem('token') !== null;
  const currentPath = window.location.pathname;

  // Page de login
  if (currentPath === '/login') {
    return <Login />;
  }

  // Redirection vers login si non authentifié
  if (!isAuthenticated) {
    window.location.href = '/login';
    return null;
  }

  return (
    <div className="App">
      <header style={headerStyle}>
        <h1>Bootcamp Full Stack - Groupe A</h1>
        <nav style={navStyle}>
          <a href="/" style={linkStyle}>Dashboard</a>
          <a href="/patients" style={linkStyle}>Patients</a>
          <button 
            onClick={() => {
              localStorage.removeItem('token');
              window.location.href = '/login';
            }}
            style={logoutButtonStyle}
          >
            Déconnexion
          </button>
        </nav>
      </header>
      <main>
        {currentPath === '/' && <Dashboard />}
        {currentPath === '/patients' && <PatientsPage />}
      </main>
    </div>
  );
}

const headerStyle = {
  backgroundColor: '#282c34',
  padding: '20px',
  color: 'white',
  textAlign: 'center' as const,
  marginBottom: '30px',
};

const navStyle = {
  marginTop: '15px',
  display: 'flex',
  justifyContent: 'center',
  gap: '20px',
  alignItems: 'center',
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '5px 15px',
  borderRadius: '4px',
  backgroundColor: 'rgba(255,255,255,0.1)',
};

const logoutButtonStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '5px 15px',
  borderRadius: '4px',
  backgroundColor: '#ff4444',
  border: 'none',
  cursor: 'pointer',
  fontSize: '16px',
};

export default App;