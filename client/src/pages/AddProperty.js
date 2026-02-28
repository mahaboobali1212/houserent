import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyService } from '../services';

export default function AddProperty() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('1');
  const [propertyType, setPropertyType] = useState('apartment');
  const [amenities, setAmenities] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await propertyService.create({
        title,
        description,
        location,
        price: Number(price),
        bedrooms: Number(bedrooms),
        propertyType,
        amenities: amenities.split(',').map((a) => a.trim()),
      });
      navigate('/owner/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create property');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card">
          <div className="card-body">
            <h3 className="card-title">Add New Property</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input type="text" className="form-control" value={location} onChange={(e) => setLocation(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Price (₹/month)</label>
                <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Bedrooms</label>
                <input type="number" className="form-control" value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Property Type</label>
                <select className="form-select" value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="studio">Studio</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Amenities (comma-separated)</label>
                <input type="text" className="form-control" value={amenities} onChange={(e) => setAmenities(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-success w-100" disabled={loading}>
                {loading ? 'Creating...' : 'Create Property'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
