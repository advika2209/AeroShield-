
import React from 'react';

const ThreatIntel: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-glow">Threat Intel Feed</h2>
      <div className="bg-gray-800/50 p-6 rounded-lg border border-green-500/20 neon-glow">
        <h3 className="text-lg font-bold mb-4">Aviation-Specific Threat Updates</h3>
        <p className="text-gray-400">Live feed of global cyber threats relevant to the aviation industry.</p>
        {/* This feed would be powered by Gemini, constantly analyzing data sources to provide tailored, actionable intelligence. */}
        <div className="mt-4 border-t border-green-500/20 pt-4">
            <p className="text-red-400">[HIGH] New ransomware 'AeroLock' targeting airline booking systems detected in Eastern Europe.</p>
        </div>
      </div>
    </div>
  );
};

export default ThreatIntel;
