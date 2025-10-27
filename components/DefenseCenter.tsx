
import React from 'react';

const DefenseCenter: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-glow">CyberCommand</h2>
      <div className="bg-gray-800/50 p-6 rounded-lg border border-green-500/20 neon-glow">
        <h3 className="text-lg font-bold mb-4">Threat Forecast Meter</h3>
        <div className="relative pt-1">
          <div className="overflow-hidden h-3 mb-4 text-xs flex rounded bg-gray-700">
            <div style={{ width: '65%' }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-yellow-500 to-red-600"></div>
          </div>
          <p className="text-center">65% Threat Likelihood (Next 24h)</p>
        </div>
      </div>
       <div className="bg-gray-800/50 p-6 rounded-lg border border-green-500/20 neon-glow">
        <h3 className="text-lg font-bold mb-4">Simulation Console</h3>
        <p className="text-gray-400 mb-4">Launch attack simulations to identify weaknesses in your defense.</p>
        {/* Gemini could generate dynamic, realistic simulation scenarios based on the latest threat intel. */}
        <button className="bg-red-500/30 text-red-300 hover:bg-red-500/50 px-4 py-2 rounded-md transition-colors">Run Ransomware Defense Drill</button>
      </div>
       <div className="bg-gray-800/50 p-6 rounded-lg border border-green-500/20 neon-glow">
        <h3 className="text-lg font-bold mb-4">Auto-Response Playbooks</h3>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>IF [Vendor API Anomaly] THEN [Isolate API & Notify Admin]</li>
            <li>IF [Ransomware Signature Detected] THEN [Lockdown Network Segment & Backup Data]</li>
        </ul>
      </div>
    </div>
  );
};

export default DefenseCenter;
