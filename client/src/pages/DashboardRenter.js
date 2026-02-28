import React, { useEffect, useState } from 'react';
import { propertyService, bookingService } from '../services';

export default function DashboardRenter() {
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [filters, setFilters] = useState({ location: '', minPrice: '', maxPrice: '', bedrooms: '' });
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    try {
      const { data } = await propertyService.getAll(filters);
      setProperties(data.properties);
    } catch (err) {
      console.error('Failed to fetch properties', err);
    }
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        await Promise.all([fetchProperties(), bookingService.getAll().then((res) => setBookings(res.data))]);
      } catch (err) {
        console.error('Failed to fetch', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [filters]);

  if (loading) return <div className="alert alert-info">Loading...</div>;

  return (
    <div>
      <h2>Renter Dashboard</h2>
      <h4 className="mt-4">Search Properties</h4>
      <div className="row mb-3">
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Location"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Bedrooms"
            value={filters.bedrooms}
            onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
          />
        </div>
      </div>
      <h5>Available Properties</h5>
      <div className="row">
        {properties.map((prop) => (
          <div key={prop._id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{prop.title}</h5>
                <p className="card-text">{prop.location}</p>
                <p className="fw-bold">₹{prop.price}/month</p>
                <button className="btn btn-primary btn-sm">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <h4 className="mt-4">My Bookings</h4>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>{b.property?.title}</td>
                <td>{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
