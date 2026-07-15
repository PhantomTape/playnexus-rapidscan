import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com');
  const [tools, setTools] = useState<string[]>(['nmap', 'nikto', 'sqlmap', 'wpscan']);
  const [threads, setThreads] = useState(5);
  const [update, setUpdate] = useState(false);
  const [verbose, setVerbose] = useState(false);

  const availableTools = ['nmap', 'nikto', 'sqlmap', 'wpscan', 'whatweb', 'uniscan', 'dnsrecon', 'theharvester'];

  const toggleTool = (tool: string) => {
    setTools(prev => 
      prev.includes(tool) 
        ? prev.filter(t => t !== tool)
        : [...prev, tool]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        tools: tools.length > 0 ? tools : undefined,
        threads: threads > 0 ? threads : undefined,
        update,
        verbose
      });
    }
  };

  return (
    <div className="scan-panel speed-glass-panel">
      <h2 className="panel-title speed-text">Rapidscan Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input 
            type="text" 
            value={target} 
            onChange={(e) => setTarget(e.target.value)} 
            placeholder="https://example.com" 
            className="speed-input" 
            disabled={isScanning} 
            required 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Tools</label>
          <div className="tools-grid">
            {availableTools.map(tool => (
              <button
                key={tool}
                type="button"
                className={`tool-btn ${tools.includes(tool) ? 'active' : ''}`}
                onClick={() => toggleTool(tool)}
                disabled={isScanning}
              >
                {tool}
              </button>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Threads: {threads}</label>
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={threads} 
            onChange={(e) => setThreads(parseInt(e.target.value))} 
            className="speed-slider" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={update} 
              onChange={(e) => setUpdate(e.target.checked)} 
              disabled={isScanning} 
              className="speed-checkbox" 
            />
            <span>Update Tools</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={verbose} 
              onChange={(e) => setVerbose(e.target.checked)} 
              disabled={isScanning} 
              className="speed-checkbox" 
            />
            <span>Verbose Output</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button 
          type="submit" 
          className={`scan-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Scan' : 'Start Rapidscan'}
        </button>
      </form>
    </div>
  );
};
