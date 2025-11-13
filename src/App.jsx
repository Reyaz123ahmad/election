



// // App.js
// import React, { useState, useEffect } from 'react';
// import './App.css';

// const BACKEND_URL = 'http://192.168.1.100:3000'; // apna IP/port set karo

// function App() {
//   const [electionData, setElectionData] = useState({
//     india: { seats: 0 },
//     nda: { seats: 0 },
//     jansuraj: { seats: 0 },
//     aimim: { seats: 0 },
//     others: { seats: 0 }
//   });

//   const [candidateUpdates, setCandidateUpdates] = useState([]);
//   const [lastUpdate, setLastUpdate] = useState('');

//   // Form states
//   const [formElection, setFormElection] = useState({
//     india: 0, nda: 0, jansuraj: 0, aimim: 0, others: 0
//   });
//   const [formCandidate, setFormCandidate] = useState({
//     constituency: '', candidateName: '', party: '', voteLead: 0
//   });

//   // Fetch all data
//   const fetchAllData = async () => {
//     try {
//       const [electionRes, candidateRes] = await Promise.all([
//         fetch(`${BACKEND_URL}/api/election-data`),
//         fetch(`${BACKEND_URL}/api/candidate-updates`)
//       ]);

//       if (electionRes.ok) {
//         const electionData = await electionRes.json();
//         setElectionData(electionData);
//       }

//       if (candidateRes.ok) {
//         const candidateData = await candidateRes.json();
//         setCandidateUpdates(candidateData);
//       }

//       setLastUpdate(new Date().toLocaleTimeString());
//     } catch (error) {
//       console.log('Connection error, retrying...');
//     }
//   };

//   useEffect(() => {
//     fetchAllData();
//     const interval = setInterval(fetchAllData, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   // Auto-remove candidate updates after 1 minute
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date().getTime();
//       setCandidateUpdates(prev =>
//         prev.filter(update => now - new Date(update.timestamp).getTime() < 60000)
//       );
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   // Update election data
//   const handleElectionUpdate = async () => {
//     await fetch(`${BACKEND_URL}/api/election-data`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         india: { seats: parseInt(formElection.india) },
//         nda: { seats: parseInt(formElection.nda) },
//         jansuraj: { seats: parseInt(formElection.jansuraj) },
//         aimim: { seats: parseInt(formElection.aimim) },
//         others: { seats: parseInt(formElection.others) }
//       })
//     });
//     fetchAllData();
//   };

//   // Add candidate update
//   const handleCandidateUpdate = async () => {
//     await fetch(`${BACKEND_URL}/api/candidate-updates`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(formCandidate)
//     });
//     setFormCandidate({ constituency: '', candidateName: '', party: '', voteLead: 0 });
//     fetchAllData();
//   };

//   return (
//     <div className="App">
//       <header className="header">
//         <h1>Bihar Vidhan Sabha Election 2025 Chunao Natija</h1>
//         <div className="total-seats">Total Seats: 243</div>
//         <div className="last-update">Last Updated: {lastUpdate}</div>
//       </header>

//       {/* Election Data Update Form */}
//       <section className="update-section">
//         <h2>Update Election Data</h2>
//         {['india','nda','jansuraj','aimim','others'].map(party => (
//           <div key={party}>
//             <label>{party.toUpperCase()} Seats: </label>
//             <input
//               type="number"
//               value={formElection[party]}
//               onChange={e => setFormElection({...formElection, [party]: e.target.value})}
//             />
//           </div>
//         ))}
//         <button onClick={handleElectionUpdate}>Update Election Data</button>
//       </section>

//       {/* Candidate Update Form */}
//       <section className="update-section">
//         <h2>Add Candidate Update</h2>
//         <input
//           type="text"
//           placeholder="Constituency"
//           value={formCandidate.constituency}
//           onChange={e => setFormCandidate({...formCandidate, constituency: e.target.value})}
//         />
//         <input
//           type="text"
//           placeholder="Candidate Name"
//           value={formCandidate.candidateName}
//           onChange={e => setFormCandidate({...formCandidate, candidateName: e.target.value})}
//         />
//         <input
//           type="text"
//           placeholder="Party"
//           value={formCandidate.party}
//           onChange={e => setFormCandidate({...formCandidate, party: e.target.value})}
//         />
//         <input
//           type="number"
//           placeholder="Vote Lead"
//           value={formCandidate.voteLead}
//           onChange={e => setFormCandidate({...formCandidate, voteLead: e.target.value})}
//         />
//         <button onClick={handleCandidateUpdate}>Add Candidate Update</button>
//       </section>

//       {/* Display Panels */}
//       <div className="main-content">
//         {/* INDIA Panel */}
//         <div className="party-panel india-panel">
//           <h2>INDIA</h2>
//           <div className="seats-count">{electionData.india.seats}</div>
//         </div>

//         {/* Candidate Updates */}
//         <div className="candidate-updates">
//           <h3>Live Candidate Updates</h3>
//           <div className="updates-container">
//             {candidateUpdates.length > 0 ? (
//               candidateUpdates.map((update, index) => (
//                 <div key={index} className="candidate-update">
//                   <div className="constituency">{update.constituency}</div>
//                   <div className="candidate-info">
//                     <span>{update.candidateName} ({update.party})</span>
//                     <span>{update.voteLead} votes ahead</span>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="no-updates">No recent updates</div>
//             )}
//           </div>
//         </div>

//         {/* NDA Panel */}
//         <div className="party-panel nda-panel">
//           <h2>NDA</h2>
//           <div className="seats-count">{electionData.nda.seats}</div>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="footer">
//         <div>Jan Suraj: {electionData.jansuraj.seats}</div>
//         <div>AIMIM: {electionData.aimim.seats}</div>
//         <div>Others: {electionData.others.seats}</div>
//       </footer>
//     </div>
//   );
// }

// export default App;




import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import AdminPanel from './pages/AdminPanel';
import { ROUTES } from './constants/routes';

function App() {
  return (
    <Router>
      <Header />
      <main className="min-h-screen bg-gray-50 py-6 px-4">
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.ADMIN} element={<AdminPanel />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
