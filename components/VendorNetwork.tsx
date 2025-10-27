
import React from 'react';
import type { Vendor } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';


const ComplianceBadge: React.FC<{ label: string; compliant: boolean }> = ({ label, compliant }) => (
    <span className={`text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full ${compliant ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>
        {compliant ? `${label} ✔` : `${label} ⚠️`}
    </span>
);

const VendorCard: React.FC<{ vendor: Vendor }> = ({ vendor }) => (
    <div className="bg-gray-800/50 p-4 rounded-lg border border-green-500/20 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:bg-gray-800 transition-colors">
        <div className="mb-3 sm:mb-0">
            <h3 className="text-lg font-bold">{vendor.name}</h3>
            <div>
                <ComplianceBadge label="ISO 27001" compliant={vendor.compliance.iso27001} />
                <ComplianceBadge label="SOC 2" compliant={vendor.compliance.soc2} />
                <ComplianceBadge label="GDPR" compliant={vendor.compliance.gdpr} />
            </div>
        </div>
        <div className="flex items-center space-x-4">
            <div className="text-right">
                <p className="text-xs text-gray-400">Trust Score</p>
                <p className={`text-2xl font-bold ${vendor.trustScore > 8 ? 'text-green-400' : 'text-yellow-400'}`}>{vendor.trustScore.toFixed(1)}</p>
            </div>
            <button className="bg-green-500/20 text-green-300 hover:bg-green-500/40 px-3 py-2 rounded-md text-sm transition-colors">Run Audit</button>
        </div>
    </div>
);

const mockVendors: Vendor[] = [
    { id: '1', name: 'SkyLink Avionics', trustScore: 9.2, compliance: { iso27001: true, soc2: true, gdpr: true }, anomalyData: [{name: '00:00', value: 120}, {name: '06:00', value: 150}, {name: '12:00', value: 130}, {name: '18:00', value: 250}, {name: '24:00', value: 140}] },
    { id: '2', name: 'Global Catering Services', trustScore: 7.8, compliance: { iso27001: true, soc2: false, gdpr: true }, anomalyData: [{name: '00:00', value: 300}, {name: '06:00', value: 310}, {name: '12:00', value: 290}, {name: '18:00', value: 330}, {name: '24:00', value: 305}] },
    { id: '3', name: 'AeroFuel Solutions', trustScore: 8.9, compliance: { iso27001: true, soc2: true, gdpr: true }, anomalyData: [{name: '00:00', value: 50}, {name: '06:00', value: 55}, {name: '12:00', value: 60}, {name: '18:00', value: 52}, {name: '24:00', value: 58}] },
];

const VendorNetwork: React.FC = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-glow">AIRSAFE Vendor Shield</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                     {mockVendors.map(vendor => <VendorCard key={vendor.id} vendor={vendor} />)}
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-green-500/20 neon-glow">
                    <h3 className="text-lg font-bold mb-4 text-glow">Real-time Anomaly Graph</h3>
                    <div className="w-full h-80">
                         {/* Gemini could analyze this data to provide insights: "Spike in traffic for SkyLink Avionics at 18:00 correlates with a new software patch deployment." */}
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis dataKey="name" stroke="#6b7280" />
                                <YAxis stroke="#6b7280" />
                                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #34d399' }} />
                                <Legend />
                                <Line type="monotone" data={mockVendors[0].anomalyData} dataKey="value" name="SkyLink API Calls" stroke="#34d399" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                                <Line type="monotone" data={mockVendors[1].anomalyData} dataKey="value" name="Global Catering Requests" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VendorNetwork;
