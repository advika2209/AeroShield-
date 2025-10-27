
import React from 'react';

const Alerts: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-glow">Alerts & Messaging</h2>
      <div className="bg-gray-800/50 p-6 rounded-lg border border-green-500/20 neon-glow">
        <h3 className="text-lg font-bold mb-4">Secure Comms Channel</h3>
        <p className="text-gray-400">End-to-end encrypted chats for incident response teams.</p>
        {/* A feature could be using Gemini to summarize long chat threads during a crisis to quickly brief new responders. */}
      </div>
    </div>
  );
};

export default Alerts;
