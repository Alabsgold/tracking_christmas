import React, { useState } from 'react';

const AssetManager = () => {
    const [uploading, setUploading] = useState(false);

    // In a real app, this would upload to Firebase Storage
    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        console.log("Mock Uploading:", file.name);

        // Simulate upload delay
        setTimeout(() => {
            setUploading(false);
            alert(`File ${file.name} uploaded successfully to Firebase Storage (Mock)!`);
        }, 1500);
    };

    return (
        <div style={{
            position: 'absolute',
            bottom: 20,
            right: 20,
            zIndex: 10,
            background: 'rgba(255,255,255,0.9)',
            color: '#333',
            padding: '15px',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
            <h3 style={{ margin: '0 0 10px 0' }}>🎅 Asset Manager</h3>
            <p style={{ fontSize: '0.8em', margin: '0 0 10px 0' }}>Upload new 3D Santa Models (.glb)</p>

            <input
                type="file"
                accept=".glb,.gltf"
                onChange={handleFileUpload}
                disabled={uploading}
            />

            {uploading && <div style={{ marginTop: '10px', color: 'blue' }}>Uploading...</div>}

            <div style={{ marginTop: '15px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
                <small>Firebase Storage Integration</small>
            </div>
        </div>
    );
};

export default AssetManager;
