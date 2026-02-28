import React, { useEffect, useState } from 'react';
import { propertyService, bookingService } from '../services';

export default function DashboardOwner() {
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [propsRes, bookingsRes] = await Promise.all([propertyService.getOwnerProperties(), bookingService.getAll()]);
        setProperties(propsRes.data);
        setBookings(bookingsRes.data.filter((b) => b.owner._id === JSON.parse(localStorage.getItem('user')).id));
      } catch (err) {
        console.error('Failed to fetch', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <div className="alert alert-info">Loading...</div>;

  return (
    <div>
      <h2>Owner Dashboard</h2>
      <h4 className="mt-4">My Properties</h4>
      {properties.length === 0 ? (
        <p>No properties listed yet.</p>
      ) : (
        <div className="row">
          {properties.map((prop) => (
            <div key={prop._id} className="col-md-4 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{prop.title}</h5>
                  <p className="card-text">{prop.location}</p>
                  <p className="fw-bold">₹{prop.price}/month</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <h4 className="mt-4">Booking Requests</h4>
      {bookings.length === 0 ? (
        <p>No booking requests yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Renter</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>{b.property?.title}</td>
                <td>{b.renter?.email}</td>
                <td>{b.status}</td>
                <td>
                  {b.status === 'pending' && (
                    <>
                      <button
                        className="btn btn-sm btn-success me-1"
                        onClick={() => bookingService.updateStatus(b._id, 'approved')}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => bookingService.updateStatus(b._id, 'rejected')}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
