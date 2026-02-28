import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PropertyDetails from './pages/PropertyDetails';
import DashboardOwner from './pages/DashboardOwner';
import DashboardRenter from './pages/DashboardRenter';
import AdminDashboard from './pages/AdminDashboard';
import AddProperty from './pages/AddProperty';
import BookingPage from './pages/BookingPage';
import ChatPage from './pages/ChatPage';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/owner/dashboard" element={<DashboardOwner />} />
          <Route path="/renter/dashboard" element={<DashboardRenter />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/add-property" element={<AddProperty />} />
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
