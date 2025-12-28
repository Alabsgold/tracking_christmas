import React from 'react';

const Dashboard = ({ isConnected, handData, children }) => {
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      {/* 3D Scene Container */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        {children}
      </div>

      {/* UI Overlay */}
      <div style={{
        position: 'absolute',
        top: 20,
        left: 20,
        zIndex: 10,
        background: 'rgba(0,0,0,0.7)',
        color: 'white',
        padding: '20px',
        borderRadius: '10px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h2>🎄 Santa Hand Tracker</h2>
        <div style={{ marginBottom: '10px' }}>
          Status: <span style={{ color: isConnected ? '#4caf50' : '#f44336', fontWeight: 'bold' }}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>

        <div>
          <p>Tracking Data:</p>
          <pre style={{ fontSize: '10px', maxHeight: '100px', overflow: 'auto', background: '#333', padding: '5px' }}>
            {handData && handData.length > 0
              ? `Hands Detected: ${handData.length}\nWrist Pos: X=${handData[0][0].x.toFixed(2)}`
              : 'No hands detected'}
          </pre>
        </div>

        <div style={{ marginTop: '20px', fontSize: '0.8em', color: '#aaa' }}>
          Backend: Python/MediaPipe<br/>
          Frontend: React/Three.js<br/>
          Avatar: Procedural Generation (Gemini 3 style)
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
