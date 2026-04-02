'use client';

import { useState } from 'react';

export default function Messages() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: 'Robert Johnson',
      email: 'robert@email.com',
      message: 'Hi, I am interested in your property. Can you tell me more about the condition?',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: 'new',
    },
    {
      id: 2,
      name: 'Sarah Williams',
      email: 'sarah@email.com',
      message: 'What is the earliest showing time available?',
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      status: 'new',
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael@email.com',
      message: 'Thanks for the quick response to my questions.',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      status: 'replied',
    },
  ]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');

  const handleReply = (messageId) => {
    if (replyText.trim()) {
      setMessages(messages.map(msg =>
        msg.id === messageId ? { ...msg, status: 'replied' } : msg
      ));
      setReplyText('');
      setSelectedMessage(null);
    }
  };

  const formatDate = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Inquiry Inbox</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Messages</h2>

            <div className="space-y-2">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  onClick={() => setSelectedMessage(msg)}
                  className={`p-4 border rounded-lg cursor-pointer transition ${
                    selectedMessage?.id === msg.id
                      ? 'bg-blue-50 border-blue-400'
                      : msg.status === 'new'
                        ? 'bg-yellow-50 border-yellow-200 hover:border-yellow-300'
                        : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{msg.name}</h3>
                    <div className="flex gap-2">
                      <span className={`badge ${msg.status === 'new' ? 'badge-warning' : 'badge-success'}`}>
                        {msg.status === 'new' ? 'NEW' : 'REPLIED'}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{msg.email}</p>
                  <p className="text-sm text-gray-700 line-clamp-2">{msg.message}</p>
                  <p className="text-xs text-gray-500 mt-2">{formatDate(msg.createdAt)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {selectedMessage ? (
            <div className="card sticky top-6">
              <h2 className="text-xl font-bold mb-4">Reply</h2>

              <div className="bg-gray-50 p-4 rounded mb-4">
                <h3 className="font-semibold text-sm mb-1">{selectedMessage.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{selectedMessage.email}</p>
                <p className="text-sm">{selectedMessage.message}</p>
              </div>

              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                rows="5"
              ></textarea>

              <div className="flex gap-2">
                <button
                  onClick={() => handleReply(selectedMessage.id)}
                  disabled={!replyText.trim()}
                  className="flex-1 btn btn-primary disabled:opacity-50"
                >
                  Send Reply
                </button>
                <button
                  onClick={() => {
                    setSelectedMessage(null);
                    setReplyText('');
                  }}
                  className="btn btn-secondary px-4"
                >
                  Cancel
                </button>
              </div>

              <hr className="my-4" />

              <div className="space-y-3">
                <button className="w-full btn btn-secondary justify-center text-sm">
                  Schedule Showing
                </button>
                <button className="w-full btn btn-secondary justify-center text-sm">
                  Archive Message
                </button>
              </div>
            </div>
          ) : (
            <div className="card sticky top-6 text-center text-gray-500 py-8">
              <p>Select a message to reply</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
