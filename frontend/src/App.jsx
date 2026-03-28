import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import PatientSupport from './components/PatientSupport';
import Volunteer from './components/Volunteer';
import Contact from './components/Contact';
import FAQBot from './components/FAQBot';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <div className="nav-brand">Mini Healthcare Support</div>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/patient">Patient Support</Link>
            <Link to="/volunteer">Volunteer</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patient" element={<PatientSupport />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <FAQBot />
      </div>
    </Router>
  );
}

export default App;