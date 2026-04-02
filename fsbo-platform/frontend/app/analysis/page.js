'use client';

import { useState } from 'react';
import { analyzeOffers } from '../lib/api';

export default function Analysis() {
  const [listingId, setListingId] = useState('1');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock analyzed offers data
  const mockAnalysis = {
    analysis: [
      {
        id: 1,
        price: 420000,
        net: 410000,
        riskScore: 1,
        rankingScore: 408000,
        financingType: 'cash',
        downPaymentPct: null,
        closingDays: 14,
      },
      {
        id: 2,
        price: 415000,
        net: 407750,
        riskScore: 4,
        rankingScore: 399750,
        financingType: 'conventional',
        downPaymentPct: 20,
        closingDays: 30,
      },
    ],
    recommended: {
      id: 1,
      rankingScore: 408000,
    },
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Mock API call - replace with actual call when backend ready
      setTimeout(() => {
        setAnalysis(mockAnalysis);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to analyze offers: ' + err.message);
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Offer Analysis</h1>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2">
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6">Ranked Offers</h2>

            {!analysis ? (
              <div className="text-center py-12 text-gray-500">
                Select a listing and click "Analyze" to see ranked offers
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Rank</th>
                      <th className="text-left py-3 px-4 font-semibold">Price</th>
                      <th className="text-left py-3 px-4 font-semibold">Net</th>
                      <th className="text-left py-3 px-4 font-semibold">Risk</th>
                      <th className="text-left py-3 px-4 font-semibold">Score</th>
                      <th className="text-left py-3 px-4 font-semibold">Financing</th>
                      <th className="text-left py-3 px-4 font-semibold">Days</th>
                      <th className="text-left py-3 px-4 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analysis.analysis.map((offer, idx) => (
                      <tr key={offer.id} className={idx === 0 ? 'bg-green-50 border-b' : 'border-b'}>
                        <td className="py-3 px-4">
                          {idx === 0 ? <span className="badge badge-success">RECOMMENDED</span> : `#${idx + 1}`}
                        </td>
                        <td className="py-3 px-4 font-semibold">${offer.price.toLocaleString()}</td>
                        <td className="py-3 px-4">${offer.net.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <span className={`badge ${offer.riskScore <= 2 ? 'badge-success' : offer.riskScore <= 4 ? 'badge-warning' : 'badge-danger'}`}>
                            {offer.riskScore}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-bold text-lg text-blue-600">${offer.rankingScore.toLocaleString()}</td>
                        <td className="py-3 px-4">{offer.financingType}</td>
                        <td className="py-3 px-4">{offer.closingDays}</td>
                        <td className="py-3 px-4">
                          <button className="text-blue-600 hover:underline text-sm font-medium">
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {analysis && (
            <div className="grid grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-bold mb-4">Why This Offer?</h3>
                <p className="text-gray-700 mb-4">
                  This offer scores highest due to:
                </p>
                <ul className="space-y-2 text-sm">
                  <li>✓ Highest net proceeds</li>
                  <li>✓ Lowest risk (cash offer)</li>
                  <li>✓ Fastest closing (14 days)</li>
                  <li>✓ No contingencies</li>
                </ul>
              </div>

              <div className="card">
                <h3 className="text-lg font-bold mb-4">Key Metrics</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Recommended Score</p>
                    <p className="text-2xl font-bold text-green-600">${analysis.recommended.rankingScore.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Next Best Score</p>
                    <p className="text-xl font-semibold text-gray-700">${analysis.analysis[1]?.rankingScore.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="card sticky top-6">
            <h2 className="text-xl font-bold mb-6">Run Analysis</h2>
            
            <form onSubmit={handleAnalyze} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Listing ID</label>
                <select
                  value={listingId}
                  onChange={(e) => setListingId(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1">Listing 1</option>
                  <option value="2">Listing 2</option>
                  <option value="3">Listing 3</option>
                </select>
              </div>

              {error && <div className="bg-red-100 text-red-800 p-3 rounded">{error}</div>}

              <button
                type="submit"
                disabled={loading}
                className="w-full btn btn-primary disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Analyze Offers'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t">
              <h3 className="font-semibold mb-3">Scoring Formula</h3>
              <div className="text-xs text-gray-600 space-y-2 bg-gray-50 p-3 rounded">
                <p><strong>Net:</strong> Price - Concessions - (Price × 1.5%)</p>
                <p><strong>Risk:</strong> Financing type + contingencies</p>
                <p><strong>Score:</strong> Net - (Risk × $2,000)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
