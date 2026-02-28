import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Home() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-4">Welcome to HouseHunt 🏠</h1>
        <p className="lead">Find your perfect rental home</p>
        {!user && (
          <>
            <button className="btn btn-primary btn-lg me-2" onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="btn btn-success btn-lg" onClick={() => navigate('/register')}>
              Register
            </button>
          </>
        )}
      </div>
      {user && (
        <div className="alert alert-info">
          <p>Logged in as: <strong>{user.email}</strong> ({user.role})</p>
        </div>
      )}
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <div className="card-body text-center">
              <h5 className="card-title">🔐 Secure</h5>
              <p className="card-text">JWT authentication and role-based access control</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card">
            <div className="card-body text-center">
              <h5 className="card-title">💬 Chat</h5>
              <p className="card-text">Real-time messaging with Socket.io</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card">
            <div className="card-body text-center">
              <h5 className="card-title">📱 Modern UI</h5>
              <p className="card-text">Built with React and Material Design</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
