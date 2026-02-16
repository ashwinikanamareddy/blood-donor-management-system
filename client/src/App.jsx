import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import DonorDashboard from './pages/DonorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import HospitalDashboard from './pages/HospitalDashboard';

import EmergencyRequest from './pages/EmergencyRequest';
import ChatWidget from './components/ChatWidget';
import Layout from './components/Layout';

// Private Route Wrapper
const PrivateRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/emergency-request" element={<EmergencyRequest />} />

            <Route path="/donor-dashboard" element={
              <PrivateRoute><DonorDashboard /></PrivateRoute>
            } />

            <Route path="/patient-dashboard" element={
              <PrivateRoute><PatientDashboard /></PrivateRoute>
            } />

            <Route path="/hospital-dashboard" element={
              <PrivateRoute><HospitalDashboard /></PrivateRoute>
            } />
          </Routes>
          <ChatWidget />
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
