import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Pointing exactly to: src -> pages -> public -> Landingpage.jsx
import Landingpage from './pages/public/Landingpage'; 

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landingpage />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;