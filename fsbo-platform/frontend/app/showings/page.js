'use client';

import { useState } from 'react';

export default function Showings() {
  const [showings, setShowings] = useState([
    {
      id: 1,
      buyerName: 'Emma Davis',
      buyerEmail: 'emma@email.com',
      requestedDateTime: new Date('2026-04-05T10:00:00'),
      status: 'pending',
    },
    {
      id: 2,
      buyerName: 'James Wilson',
      buyerEmail: 'james@email.com',
      requestedDateTime: new Date('2026-04-05T14:00:00'),
      status: 'pending',
    },
    {
      id: 3,
      buyerName: 'Lisa Anderson',
      buyerEmail: 'lisa@email.com',
      requestedDateTime: new Date('2026-04-06T11:00:00'),
      status: 'accepted',
    },
    {
      id: 4,
      buyerName: 'Tom Garcia',
      buyerEmail: 'tom@email.com',
      requestedDateTime: new Date('2026-04-07T15:00:00'),
      status: 'rejected',
    },
  ]);
  const [availabilityForm, setAvailabilityForm] = useState({
    dayOfWeek: 'Monday',
    startTime: '09:00',
    endTime: '18:00',
  });
  const [selectedShowing, setSelectedShowing] = useState(null);

  const handleRespondToShowing = (id, status) => {
    setShowings(showings.map(s =>
      s.id === id ? { ...s, status } : s
    ));
    setSelectedShowing(null);
  };

  const formatDateTime = (date) => {
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted':
        return 'badge-success';
      case 'rejected':
        return 'badge-danger';
      default:
        return 'badge-warning';
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Showing Scheduler</h1>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-gray-500 text-sm uppercase tracking-wide mb-2">Pending</h3>
          <p className="text-4xl font-bold text-yellow-600">{showings.filter(s => s.status === 'pending').length}</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 text-sm uppercase tracking-wide mb-2">Accepted</h3>
          <p className="text-4xl font-bold text-green-600">{showings.filter(s => s.status === 'accepted').length}</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 text-sm uppercase tracking-wide mb-2">Rejected</h3>
          <p className="text-4xl font-bold text-red-600">{showings.filter(s => s.status === 'rejected').length}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Showing Requests</h2>

            <div className="space-y-3">
              {showings.map(showing => (
                <div
                  key={showing.id}
                  onClick={() => setSelectedShowing(showing)}
                  className={`p-4 border rounded-lg cursor-pointer transition ${
                    selectedShowing?.id === showing.id
                      ? 'bg-blue-50 border-blue-400'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{showing.buyerName}</h3>
                      <p className="text-sm text-gray-600">{showing.buyerEmail}</p>
                    </div>
                    <span className={`badge ${getStatusColor(showing.status)}`}>
                      {showing.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 font-medium">
                    {formatDateTime(showing.requestedDateTime)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {selectedShowing ? (
            <div className="card sticky top-6">
              <h2 className="text-xl font-bold mb-4">Respond to Request</h2>

              <div className="bg-gray-50 p-4 rounded mb-4">
                <h3 className="font-semibold text-sm mb-1">{selectedShowing.buyerName}</h3>
                <p className="text-sm text-gray-600 mb-3">{selectedShowing.buyerEmail}</p>
                <p className="text-sm">
                  <strong>Requested Time:</strong><br />
                  {formatDateTime(selectedShowing.requestedDateTime)}
                </p>
              </div>

              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => handleRespondToShowing(selectedShowing.id, 'accepted')}
                  className="flex-1 btn btn-primary"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleRespondToShowing(selectedShowing.id, 'rejected')}
                  className="flex-1 btn btn-secondary"
                >
                  Decline
                </button>
              </div>

              {selectedShowing.status !== 'pending' && (
                <div className={`p-3 rounded text-center text-sm font-medium ${
                  selectedShowing.status === 'accepted'
                    ? 'bg-green-50 text-green-800'
                    : 'bg-red-50 text-red-800'
                }`}>
                  Status: {selectedShowing.status.toUpperCase()}
                </div>
              )}
            </div>
          ) : (
            <div className="card sticky top-6">
              <h2 className="text-2xl font-bold mb-6">Set Availability</h2>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Day of Week</label>
                  <select
                    value={availabilityForm.dayOfWeek}
                    onChange={(e) => setAvailabilityForm({...availabilityForm, dayOfWeek: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Monday</option>
                    <option>Tuesday</option>
                    <option>Wednesday</option>
                    <option>Thursday</option>
                    <option>Friday</option>
                    <option>Saturday</option>
                    <option>Sunday</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Start Time</label>
                    <input
                      type="time"
                      value={availabilityForm.startTime}
                      onChange={(e) => setAvailabilityForm({...availabilityForm, startTime: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">End Time</label>
                    <input
                      type="time"
                      value={availabilityForm.endTime}
                      onChange={(e) => setAvailabilityForm({...availabilityForm, endTime: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full btn btn-primary"
                >
                  Save Availability
                </button>
              </form>

              <hr className="my-4" />

              <h3 className="font-semibold mb-3">Your Hours</h3>
              <div className="text-sm space-y-1 text-gray-600">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
