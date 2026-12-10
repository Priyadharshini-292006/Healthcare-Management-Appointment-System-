import React, { useState } from 'react';
import AppointmentForm from './components/AppointmentForm';
import AppointmentList from './components/AppointmentList';
import './App.css';

function App() {
  const [page, setPage] = useState('book');

  return (
    <div className="app">
      <header className="app-header">
        <h1>Healthcare Appointment Management System</h1>
        <p>Book and manage healthcare appointments easily</p>
      </header>

      <nav className="navigation">
        <button
          type="button"
          className={`nav-button ${page === 'book' ? 'active' : ''}`}
          onClick={() => setPage('book')}
        >
          Book Appointment
        </button>

        <button
          type="button"
          className={`nav-button ${page === 'list' ? 'active' : ''}`}
          onClick={() => setPage('list')}
        >
          View Appointments
        </button>
      </nav>

      <main>
        {page === 'book' ? <AppointmentForm /> : <AppointmentList />}
      </main>
    </div>
  );
}

export default App;

