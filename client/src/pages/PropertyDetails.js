import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { propertyService } from '../services';

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await propertyService.getById(id);
        setProperty(data);
      } catch (err) {
        console.error('Failed to fetch property', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) return <div className="alert alert-info">Loading...</div>;
  if (!property) return <div className="alert alert-danger">Property not found</div>;

  return (
    <div className="row">
      <div className="col-md-8">
        <h2>{property.title}</h2>
        <p className="text-muted">{property.location}</p>
        <p className="lead">₹{property.price}/month</p>
        <div className="mb-3">
          <h5>Description</h5>
          <p>{property.description}</p>
        </div>
        <div className="mb-3">
          <h5>Details</h5>
          <ul>
            <li>Bedrooms: {property.bedrooms}</li>
            <li>Type: {property.propertyType}</li>
            <li>Amenities: {property.amenities.join(', ') || 'None listed'}</li>
          </ul>
        </div>
        {property.images && property.images.length > 0 && (
          <div className="mb-3">
            <h5>Images</h5>
            <div className="row">
              {property.images.map((img, i) => (
                <div key={i} className="col-md-4 mb-2">
                  <img src={img} alt={`Property ${i}`} className="img-fluid" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
