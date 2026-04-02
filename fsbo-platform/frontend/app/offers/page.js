'use client';

import { useState, useEffect } from 'react';
import { createOffer } from '../lib/api';

export default function Offers() {
  const [formData, setFormData] = useState({
    listingId: '1',
    price: '',
    financingType: 'conventional',
    downPaymentPct: '20',
    inspection: false,
    appraisal: false,
    financing: false,
    closingDays: '30',
    concessions: '0',
    earnestMoney: '',
    buyerName: '',
    buyerEmail: '',
  });
  const [offers, setOffers] = useState([
    {
      id: 1,
      price: 420000,
      financing_type: 'cash',
      down_payment_pct: null,
      closing_days: 14,
      concessions: 0,
      buyer_name: 'John Doe',
      status: 'submitted',
    },
    {
      id: 2,
      price: 415000,
      financing_type: 'conventional',
      down_payment_pct: 20,
      closing_days: 30,
      concessions: 5000,
      buyer_name: 'Jane Smith',
      status: 'submitted',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = {
        ...formData,
        listingId: parseInt(formData.listingId),
        price: parseFloat(formData.price),
        userId: 'user-123',
      };

      const response = await createOffer(data);
      setOffers([...offers, response]);
      setFormData({
        listingId: '1',
        price: '',
        financingType: 'conventional',
        downPaymentPct: '20',
        inspection: false,
        appraisal: false,
        financing: false,
        closingDays: '30',
        concessions: '0',
        earnestMoney: '',
        buyerName: '',
        buyerEmail: '',
      });
    } catch (err) {
      setError('Failed to create offer: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Offer Management</h1>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div className="card">
          <h2 className="text-2xl font-bold mb-6">Receive New Offer</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Buyer Name</label>
                <input
                  type="text"
                  name="buyerName"
                  value={formData.buyerName}
                  onChange={handleChange}
                  placeholder="John Buyer"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Buyer Email</label>
                <input
                  type="email"
                  name="buyerEmail"
                  value={formData.buyerEmail}
                  onChange={handleChange}
                  placeholder="buyer@email.com"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Offer Price</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="420000"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Financing Type</label>
              <select
                name="financingType"
                value={formData.financingType}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="cash">Cash</option>
                <option value="conventional">Conventional</option>
                <option value="FHA">FHA</option>
                <option value="VA">VA</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Down Payment %</label>
                <input
                  type="number"
                  name="downPaymentPct"
                  value={formData.downPaymentPct}
                  onChange={handleChange}
                  placeholder="20"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Closing Days</label>
                <input
                  type="number"
                  name="closingDays"
                  value={formData.closingDays}
                  onChange={handleChange}
                  placeholder="30"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Concessions ($)</label>
                <input
                  type="number"
                  name="concessions"
                  value={formData.concessions}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Earnest Money ($)</label>
                <input
                  type="number"
                  name="earnestMoney"
                  value={formData.earnestMoney}
                  onChange={handleChange}
                  placeholder="10000"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="inspection"
                  checked={formData.inspection}
                  onChange={handleChange}
                  className="w-4 h-4 mr-2"
                />
                <span className="text-sm">Includes inspection contingency</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="appraisal"
                  checked={formData.appraisal}
                  onChange={handleChange}
                  className="w-4 h-4 mr-2"
                />
                <span className="text-sm">Includes appraisal contingency</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="financing"
                  checked={formData.financing}
                  onChange={handleChange}
                  className="w-4 h-4 mr-2"
                />
                <span className="text-sm">Includes financing contingency</span>
              </label>
            </div>

            {error && <div className="bg-red-100 text-red-800 p-3 rounded">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn btn-primary disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Log Offer'}
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-6 card p-0">Offer Summary</h2>
          <div className="space-y-3">
            {offers.map(offer => (
              <div key={offer.id} className="card">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold">{offer.buyer_name}</h3>
                  <span className="badge badge-success">{offer.status}</span>
                </div>
                <p className="text-2xl font-bold text-blue-600 mb-3">${offer.price.toLocaleString()}</p>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Financing: {offer.financing_type}</p>
                  {offer.down_payment_pct && <p>Down Payment: {offer.down_payment_pct}%</p>}
                  <p>Closing: {offer.closing_days} days</p>
                  {offer.concessions > 0 && <p>Concessions: ${offer.concessions.toLocaleString()}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
