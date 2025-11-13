import React, { useState, useEffect } from 'react';

const BACKEND_URL = 'https://election-5vgi.onrender.com/api/v1';

// Reusable party card with custom background
const PartyCard = ({ name, seats, bgColor }) => (
  <div className="shadow rounded p-2 w-32 text-center sm:w-40" style={{ backgroundColor: bgColor }}>
    <h2 className="font-semibold text-xs sm:text-lg text-white">{name}</h2>
    <p className="text-xl sm:text-2xl font-bold text-white">{seats}</p>
  </div>
);

const Home = () => {
  const [electionData, setElectionData] = useState({
    india: { seats: 0 },
    nda: { seats: 0 },
    jansuraj: { seats: 0 },
    aimim: { seats: 0 },
    others: { seats: 0 }
  });

  const [candidateUpdates, setCandidateUpdates] = useState([]);
  const [lastUpdate, setLastUpdate] = useState('');

  const fetchAllData = async () => {
    try {
      const [electionRes, candidateRes] = await Promise.all([
        fetch(`${BACKEND_URL}/election`),
        fetch(`${BACKEND_URL}/candidate`)
      ]);

      if (electionRes.ok) {
        const data = await electionRes.json();
        const { india, nda, jansuraj, aimim, others } = data;
        setElectionData({ india, nda, jansuraj, aimim, others });
      }

      if (candidateRes.ok) {
        const updates = await candidateRes.json();
        setCandidateUpdates(updates);
      }

      setLastUpdate(new Date().toLocaleTimeString());
    } catch (error) {
      console.log('Connection error');
    }
  };

  useEffect(() => {
    fetchAllData();
    const interval = setInterval(fetchAllData, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl sm:text-3xl font-bold text-center mb-2">Bihar Vidhan Sabha Election 2025</h1>
      <p className="text-center text-xs sm:text-sm text-gray-600 mb-4">Last Updated: {lastUpdate}</p>

      {/* Party Panels */}
      <div className="flex flex-col items-center gap-3 mb-6">
        <div className="flex gap-7">
          <PartyCard name="INDIA" seats={electionData.india?.seats} bgColor="#147645" />
          <PartyCard name="NDA" seats={electionData.nda?.seats} bgColor="#FF940C" />
        </div>
        <div className="flex gap-7">
          <PartyCard name="JANSURAJ" seats={electionData.jansuraj?.seats} bgColor="#FFEC42" />
          <PartyCard name="AIMIM" seats={electionData.aimim?.seats} bgColor="#167352" />
        </div>
        <div className="flex justify-center mt-2">
          <PartyCard name="OTHERS" seats={electionData.others?.seats} bgColor="#D3D3D3" />
        </div>
      </div>

      {/* Candidate Updates */}
      <div className="bg-white shadow rounded p-4 max-w-xl mx-auto">
        <h3 className="text-sm sm:text-xl font-semibold mb-2">Live Candidate Updates</h3>
        {candidateUpdates.length === 0 ? (
          <p className="text-gray-500 text-xs sm:text-base">No recent updates</p>
        ) : (
          candidateUpdates.map((update, index) => (
            <div key={index} className="border-b py-2 text-xs sm:text-base">
              <strong>{update.candidateName}</strong> ({update.party}) is leading in <strong>{update.constituency}</strong> by {update.voteLead} votes.
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
