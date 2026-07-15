export interface RapidScanResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: RapidScanVulnerability[];
  tools: string[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface RapidScanVulnerability {
  id: string;
  tool: string;
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  description: string;
  url: string;
  parameter?: string;
  payload?: string;
  solution?: string;
  references?: string[];
  timestamp: Date;
}

export interface RapidScanOptions {
  target: string;
  tools?: string[];
  skip?: string[];
  update?: boolean;
  verbose?: boolean;
  threads?: number;
}

