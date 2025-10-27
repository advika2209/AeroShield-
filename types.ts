import type { ComponentType } from 'react';

export type View = 'dashboard' | 'vendors' | 'data' | 'defense' | 'reports' | 'alerts' | 'training' | 'intel';

export interface NavItem {
  id: View;
  label: string;
  // Fix: Use imported ComponentType.
  icon: ComponentType<{ className?: string }>;
}

export interface Alert {
  id: string;
  timestamp: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  message: string;
  source: string;
}

export interface Vendor {
  id: string;
  name: string;
  trustScore: number;
  compliance: {
    iso27001: boolean;
    soc2: boolean;
    gdpr: boolean;
  };
  anomalyData: { name: string; value: number }[];
}