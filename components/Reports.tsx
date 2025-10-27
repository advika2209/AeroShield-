
import React from 'react';

const Reports: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-glow">Reports & Compliance</h2>
      <div className="bg-gray-800/50 p-6 rounded-lg border border-green-500/20 neon-glow">
        <h3 className="text-lg font-bold mb-4">Report Generator</h3>
        <p className="text-gray-400 mb-4">Generate and export detailed security reports for compliance and review.</p>
        {/* Gemini could be used here to auto-generate executive summaries for these reports based on the data. */}
        <button className="bg-teal-500/20 text-teal-300 hover:bg-teal-500/40 px-4 py-2 rounded-md transition-colors">Download Monthly Report (PDF)</button>
      </div>
      <div className="bg-gray-800/50 p-6 rounded-lg border border-green-500/20 neon-glow">
        <h3 className="text-lg font-bold mb-4">Compliance Scores</h3>
         <div className="space-y-2">
            <p>GDPR: <span className="text-green-400 font-bold">98% Compliant</span></p>
            <p>EASA: <span className="text-green-400 font-bold">95% Compliant</span></p>
            <p>ICAO: <span className="text-yellow-400 font-bold">89% Compliant</span></p>
         </div>
      </div>
    </div>
  );
};

export default Reports;
