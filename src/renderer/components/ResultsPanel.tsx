import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel speed-glass-panel">
        <h2 className="panel-title speed-text">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">⚡</div>
          <h3>Ready to Scan</h3>
          <p>Configure and start a Rapidscan to discover vulnerabilities</p>
        </div>
      </div>
    );
  }

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  };

  const vulnsBySeverity = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.severity] = (acc[v.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  const vulnsByTool = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.tool] = (acc[v.tool] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel speed-glass-panel">
      <h2 className="panel-title speed-text">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> 
          <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {formatDuration(result.duration)}
          </div>
        )}
        <div className="summary-item">
          <strong>Target:</strong> {result.target}
        </div>
        {result.tools && result.tools.length > 0 && (
          <div className="summary-item">
            <strong>Tools Used:</strong> {result.tools.join(', ')}
          </div>
        )}
        <div className="summary-item">
          <strong>Vulnerabilities Found:</strong> {result.vulnerabilities?.length || 0}
        </div>
        {Object.keys(vulnsBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            {Object.entries(vulnsBySeverity).map(([sev, count]: [string, any]) => (
              <span key={sev} className={`severity-badge severity-${sev}`}>
                {sev}: {count}
              </span>
            ))}
          </div>
        )}
        {Object.keys(vulnsByTool).length > 0 && (
          <div className="summary-item">
            <strong>By Tool:</strong>
            {Object.entries(vulnsByTool).map(([tool, count]: [string, any]) => (
              <span key={tool} className="tool-badge">
                {tool}: {count}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-list">
            {result.vulnerabilities.map((vuln: any, index: number) => (
              <div key={index} className={`vuln-card severity-${vuln.severity}`}>
                <div className="vuln-header">
                  <div className="vuln-name">{vuln.name}</div>
                  <div className="vuln-badges">
                    <div className={`vuln-severity severity-${vuln.severity}`}>
                      {vuln.severity.toUpperCase()}
                    </div>
                    <div className="vuln-tool">{vuln.tool}</div>
                  </div>
                </div>
                <div className="vuln-details">
                  <div className="detail-row">
                    <span className="detail-label">URL:</span>
                    <span className="detail-value">{vuln.url}</span>
                  </div>
                  {vuln.parameter && (
                    <div className="detail-row">
                      <span className="detail-label">Parameter:</span>
                      <span className="detail-value code-text">{vuln.parameter}</span>
                    </div>
                  )}
                  {vuln.payload && (
                    <div className="detail-row">
                      <span className="detail-label">Payload:</span>
                      <span className="detail-value code-text">{vuln.payload}</span>
                    </div>
                  )}
                  <div className="detail-row">
                    <span className="detail-label">Description:</span>
                    <span className="detail-value">{vuln.description}</span>
                  </div>
                  {vuln.solution && (
                    <div className="detail-row">
                      <span className="detail-label">Solution:</span>
                      <span className="detail-value">{vuln.solution}</span>
                    </div>
                  )}
                  {vuln.references && vuln.references.length > 0 && (
                    <div className="vuln-references">
                      <strong>References:</strong>
                      <ul>
                        {vuln.references.map((ref: string, i: number) => (
                          <li key={i}>
                            <a href={ref} target="_blank" rel="noopener noreferrer">{ref}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : result.status === 'completed' ? (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No Vulnerabilities Found</h3>
            <p>The scan completed successfully with no findings.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};
