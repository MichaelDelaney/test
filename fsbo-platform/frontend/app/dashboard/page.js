'use client';

import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalListings: 0,
    activeOffers: 0,
    messages: 0,
    showings: 0,
  });
  const [loading, setLoading] = useState(true);

  // Mock data for demo
  useEffect(() => {
    setTimeout(() => {
      setStats({
        totalListings: 3,
        activeOffers: 12,
        messages: 8,
        showings: 5,
      });
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-4 gap-6 mb-12">
        <div className="card">
          <h3 className="text-gray-500 text-sm uppercase tracking-wide mb-2">Total Listings</h3>
          <p className="text-4xl font-bold text-blue-600">{stats.totalListings}</p>
        </div>
        
        <div className="card">
          <h3 className="text-gray-500 text-sm uppercase tracking-wide mb-2">Active Offers</h3>
          <p className="text-4xl font-bold text-green-600">{stats.activeOffers}</p>
        </div>
        
        <div className="card">
          <h3 className="text-gray-500 text-sm uppercase tracking-wide mb-2">Messages</h3>
          <p className="text-4xl font-bold text-yellow-600">{stats.messages}</p>
        </div>
        
        <div className="card">
          <h3 className="text-gray-500 text-sm uppercase tracking-wide mb-2">Showings</h3>
          <p className="text-4xl font-bold text-purple-600">{stats.showings}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="flex flex-col gap-3">
            <a href="/listing" className="btn btn-primary text-center">Create New Listing</a>
            <a href="/offers" className="btn btn-secondary text-center">View Offers</a>
            <a href="/analysis" className="btn btn-secondary text-center">Analyze Offers</a>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <ul className="space-y-3">
            <li className="pb-3 border-b">
              <p className="font-medium">New offer received</p>
              <p className="text-sm text-gray-500">2 hours ago</p>
            </li>
            <li className="pb-3 border-b">
              <p className="font-medium">Showing scheduled</p>
              <p className="text-sm text-gray-500">5 hours ago</p>
            </li>
            <li>
              <p className="font-medium">Listing created</p>
              <p className="text-sm text-gray-500">1 day ago</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
