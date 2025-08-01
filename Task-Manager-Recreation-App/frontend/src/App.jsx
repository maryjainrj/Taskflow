import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import NavigationBar from './components/layout/Navbar';
import GetStarted from './components/GetStarted';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Dashboard from './components/Dashboard';
import Tasks from './components/Tasks';
import Recreation from './components/Recreation';
import PrivateRoute from './components/auth/PrivateRoute';
import { useAuth } from './contexts/AuthContext';

// Component to handle conditional navbar rendering
const AppContent = () => {
  const { currentUser } = useAuth();
  
  return (
    <div className="App">
      <Routes>
        {/* Public Routes - No Navbar */}
        <Route path="/" element={<GetStarted />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Dashboard Route - No Navbar (has its own sidebar) */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        
        {/* Other Protected Routes - With Navbar */}
        <Route path="/tasks" element={
          <PrivateRoute>
            <>
              <NavigationBar />
              <Tasks />
            </>
          </PrivateRoute>
        } />
        
        <Route path="/recreation" element={
          <PrivateRoute>
            <>
              <NavigationBar />
              <Recreation />
            </>
          </PrivateRoute>
        } />
        
        {/* Redirect authenticated users from root to dashboard */}
        <Route path="/home" element={
          currentUser ? <Navigate to="/dashboard" /> : <Navigate to="/" />
        } />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;