
import React from 'react';
import type { Alert } from '../types';

const MetricCard: React.FC<{ title: string; value: string; trend: string; color: string }> = ({ title, value, trend, color }) => (
  <div className="bg-gray-800/50 p-4 rounded-lg border border-green-500/20 flex flex-col justify-between transform hover:scale-105 transition-transform duration-300 neon-glow">
    <h3 className="text-sm font-medium text-gray-400 uppercase">{title}</h3>
    <p className={`text-3xl font-bold ${color}`}>{value}</p>
    <p className="text-xs text-gray-500">{trend}</p>
  </div>
);

const AlertItem: React.FC<{ alert: Alert }> = ({ alert }) => {
    const severityColor = {
        'Critical': 'border-red-500 text-red-400',
        'High': 'border-orange-500 text-orange-400',
        'Medium': 'border-yellow-500 text-yellow-400',
        'Low': 'border-blue-500 text-blue-400',
    }[alert.severity];

    return (
        <div className={`p-3 bg-gray-800/60 border-l-4 ${severityColor} rounded-r-md mb-2 flex justify-between items-center`}>
            <div>
                <p className="font-semibold">{alert.message}</p>
                <p className="text-xs text-gray-400">{alert.source} - {alert.timestamp}</p>
            </div>
            <button className="text-xs bg-gray-700 hover:bg-red-500/50 text-white py-1 px-3 rounded transition-colors">Quarantine</button>
        </div>
    );
}

const mockAlerts: Alert[] = [
  { id: '1', timestamp: '2 mins ago', severity: 'Critical', message: 'Phishing attempt detected in Vendor API', source: 'API Gateway' },
  { id: '2', timestamp: '15 mins ago', severity: 'High', message: 'Unusual login activity from new location', source: 'Crew Management System' },
  { id: '3', timestamp: '1 hour ago', severity: 'Medium', message: 'Outdated software detected on server CX-03', source: 'System Scanner' },
  { id: '4', timestamp: '3 hours ago', severity: 'Low', message: 'Multiple failed login attempts for user J.Doe', source: 'IAM' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="System Health" value="99.2%" trend="+0.5% vs last 24h" color="text-green-400" />
        <MetricCard title="Vendor Trust Avg." value="8.7/10" trend="-0.2 vs last week" color="text-yellow-400" />
        <MetricCard title="Passenger Data Risk" value="Low" trend="2% Leak Probability" color="text-blue-400" />
        <MetricCard title="Response Readiness" value="94%" trend="Simulation Pass Rate" color="text-teal-400" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gray-800/50 p-4 rounded-lg border border-green-500/20 neon-glow">
          <h2 className="text-lg font-bold mb-4 text-glow">Live Alerts Timeline</h2>
          <div className="max-h-96 overflow-y-auto pr-2">
            {mockAlerts.map(alert => <AlertItem key={alert.id} alert={alert} />)}
          </div>
        </div>

        <div className="bg-gray-800/50 p-4 rounded-lg border border-green-500/20 flex flex-col items-center justify-center neon-glow">
          <h2 className="text-lg font-bold mb-4 text-glow">Global Threat Heat Map</h2>
          <div className="w-full h-64 bg-gray-900 rounded-md flex items-center justify-center">
            <p className="text-gray-500">Threat Map Visualization</p>
          </div>
           {/* In a real app, this could be an interactive map component like D3 or Mapbox */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
