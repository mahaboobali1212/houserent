import React, { useEffect, useState } from 'react';
import { adminService } from '../services';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [usersRes, analyticsRes] = await Promise.all([adminService.getUsers(), adminService.getAnalytics()]);
        setUsers(usersRes.data);
        setAnalytics(analyticsRes.data);
      } catch (err) {
        console.error('Failed to fetch admin data', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <div className="alert alert-info">Loading...</div>;

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h5>Total Users</h5>
              <p className="fs-3">{analytics.totalUsers}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h5>Total Properties</h5>
              <p className="fs-3">{analytics.totalProperties}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h5>Total Bookings</h5>
              <p className="fs-3">{analytics.totalBookings}</p>
            </div>
          </div>
        </div>
      </div>
      <h4>Users</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.isBlocked ? 'Blocked' : 'Active'}</td>
              <td>
                {user.role === 'owner' && !user.isApproved && (
                  <button
                    className="btn btn-sm btn-success me-1"
                    onClick={() => adminService.approveOwner(user._id)}
                  >
                    Approve
                  </button>
                )}
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => adminService.blockUser(user._id)}
                >
                  Block
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
