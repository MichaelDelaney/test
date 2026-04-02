'use client';

import { useState } from 'react';
import { createListing } from '../lib/api';

export default function Listing() {
  const [formData, setFormData] = useState({
    address: '',
    beds: '',
    baths: '',
    sqft: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = {
        ...formData,
        beds: parseInt(formData.beds),
        baths: parseFloat(formData.baths),
        sqft: parseInt(formData.sqft),
        userId: 'user-123', // Mock userId
      };

      const response = await createListing(data);
      setResult(response);
      setFormData({ address: '', beds: '', baths: '', sqft: '' });
    } catch (err) {
      setError('Failed to create listing: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Create Listing</h1>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Property Details</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Main St, City, State"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Bedrooms</label>
                  <input
                    type="number"
                    name="beds"
                    value={formData.beds}
                    onChange={handleChange}
                    placeholder="3"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bathrooms</label>
                  <input
                    type="number"
                    step="0.5"
                    name="baths"
                    value={formData.baths}
                    onChange={handleChange}
                    placeholder="2"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Square Footage</label>
                <input
                  type="number"
                  name="sqft"
                  value={formData.sqft}
                  onChange={handleChange}
                  placeholder="2000"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {error && <div className="bg-red-100 text-red-800 p-3 rounded">{error}</div>}

              <button
                type="submit"
                disabled={loading}
                className="w-full btn btn-primary disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Generate Listing'}
              </button>
            </form>
          </div>
        </div>

        {result && (
          <div>
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Generated Data</h2>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Price Range</h3>
                <div className="bg-blue-50 p-4 rounded">
                  <p className="text-2xl font-bold text-blue-600">
                    ${result.priceRange?.min?.toLocaleString()} - ${result.priceRange?.max?.toLocaleString()}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">AI-Generated Description</h3>
                <p className="bg-gray-50 p-4 rounded text-gray-700">
                  {result.description}
                </p>
              </div>

              {result.listing && (
                <div className="mt-6 pt-6 border-t">
                  <h3 className="text-lg font-semibold mb-2">Listing Created</h3>
                  <p className="text-sm text-gray-600">ID: {result.listing.id}</p>
                  <p className="text-sm text-gray-600">Status: <span className="badge badge-success">{result.listing.status}</span></p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
