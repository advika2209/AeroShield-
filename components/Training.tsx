
import React from 'react';

const Training: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-glow">Training & Awareness</h2>
      <div className="bg-gray-800/50 p-6 rounded-lg border border-green-500/20 neon-glow">
        <h3 className="text-lg font-bold mb-4">Simulation Center</h3>
        <p className="text-gray-400 mb-4">Gamified training modules to improve staff and crew cybersecurity awareness.</p>
        <button className="bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/40 px-4 py-2 rounded-md transition-colors">Start Phishing Simulation</button>
      </div>
    </div>
  );
};

export default Training;
