import React, { useState } from 'react';

const BACKEND_URL = 'https://election-5vgi.onrender.com/api/v1';

const AdminPanel = () => {
  const [formElection, setFormElection] = useState({
    india: 0, nda: 0, jansuraj: 0, aimim: 0, others: 0
  });

  const [formCandidate, setFormCandidate] = useState({
    constituency: '', candidateName: '', party: '', voteLead: 0
  });

  const handleElectionUpdate = async () => {
    await fetch(`${BACKEND_URL}/election`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        india: { seats: parseInt(formElection.india) },
        nda: { seats: parseInt(formElection.nda) },
        jansuraj: { seats: parseInt(formElection.jansuraj) },
        aimim: { seats: parseInt(formElection.aimim) },
        others: { seats: parseInt(formElection.others) }
      })
    });
    alert("Election data updated!");
  };

  const handleCandidateUpdate = async () => {
    await fetch(`${BACKEND_URL}/candidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formCandidate)
    });
    alert("Candidate update added!");
    setFormCandidate({ constituency: '', candidateName: '', party: '', voteLead: 0 });
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>

      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Update Election Data</h2>
        {Object.keys(formElection).map(party => (
          <div key={party} className="mb-2">
            <label>{party.toUpperCase()} Seats:</label>
            <input
              type="number"
              value={formElection[party]}
              onChange={e => setFormElection({ ...formElection, [party]: e.target.value })}
              className="border p-1 w-full"
            />
          </div>
        ))}
        <button onClick={handleElectionUpdate} className="bg-blue-600 text-white px-4 py-2 rounded mt-2">
          Update Election
        </button>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Add Candidate Update</h2>
        <input
          type="text"
          placeholder="Constituency"
          value={formCandidate.constituency}
          onChange={e => setFormCandidate({ ...formCandidate, constituency: e.target.value })}
          className="border p-1 w-full mb-2"
        />
        <input
          type="text"
          placeholder="Candidate Name"
          value={formCandidate.candidateName}
          onChange={e => setFormCandidate({ ...formCandidate, candidateName: e.target.value })}
          className="border p-1 w-full mb-2"
        />
        <input
          type="text"
          placeholder="Party"
          value={formCandidate.party}
          onChange={e => setFormCandidate({ ...formCandidate, party: e.target.value })}
          className="border p-1 w-full mb-2"
        />
        <input
          type="number"
          placeholder="Vote Lead"
          value={formCandidate.voteLead}
          onChange={e => setFormCandidate({ ...formCandidate, voteLead: e.target.value })}
          className="border p-1 w-full mb-2"
        />
        <button onClick={handleCandidateUpdate} className="bg-green-600 text-white px-4 py-2 rounded">
          Add Candidate Update
        </button>
      </section>
    </div>
  );
};

export default AdminPanel;
