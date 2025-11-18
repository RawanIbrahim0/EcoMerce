import React, { useState } from 'react';

export default function TestImagePage() {
  const [imageUrl, setImageUrl] = useState('http://localhost:5000/uploads/');
  const [testResults, setTestResults] = useState([]);

  const testImageUrl = async () => {
    const results = [];

    // Test 1: Check if backend is running
    try {
      const response = await fetch('http://localhost:5000/api/health');
      results.push({
        test: 'Backend Health Check',
        status: response.ok ? '✅ Pass' : '❌ Fail',
        details: `Status: ${response.status}`
      });
    } catch (error) {
      results.push({
        test: 'Backend Health Check',
        status: '❌ Fail',
        details: `Error: ${error.message}`
      });
    }

    // Test 2: Check if image URL is accessible
    try {
      const response = await fetch(imageUrl, { method: 'HEAD' });
      results.push({
        test: 'Image URL Accessibility',
        status: response.ok ? '✅ Pass' : '❌ Fail',
        details: `Status: ${response.status}`
      });
    } catch (error) {
      results.push({
        test: 'Image URL Accessibility',
        status: '❌ Fail',
        details: `Error: ${error.message}`
      });
    }

    // Test 3: Check uploads folder
    try {
      const response = await fetch('http://localhost:5000/uploads/', { method: 'GET' });
      results.push({
        test: 'Uploads Folder Access',
        status: '✅ Pass',
        details: `Status: ${response.status}`
      });
    } catch (error) {
      results.push({
        test: 'Uploads Folder Access',
        status: '⚠️ Warning',
        details: `Error: ${error.message}`
      });
    }

    setTestResults(results);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Image URL Test Utility</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '10px', 
            marginBottom: '10px',
            fontSize: '14px'
          }}
          placeholder="Enter image URL to test"
        />
        <button 
          onClick={testImageUrl}
          style={{
            padding: '10px 20px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Run Tests
        </button>
      </div>

      {testResults.length > 0 && (
        <div>
          <h2>Test Results:</h2>
          {testResults.map((result, idx) => (
            <div 
              key={idx}
              style={{
                padding: '15px',
                marginBottom: '10px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                backgroundColor: '#f9f9f9'
              }}
            >
              <h3 style={{ margin: '0 0 10px 0' }}>{result.test}</h3>
              <p style={{ margin: '5px 0' }}>
                <strong>Status:</strong> {result.status}
              </p>
              <p style={{ margin: '5px 0', color: '#666' }}>
                <strong>Details:</strong> {result.details}
              </p>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
        <h3>Debug Information:</h3>
        <ul>
          <li>Backend URL: http://localhost:5000</li>
          <li>API Endpoint: http://localhost:5000/api</li>
          <li>Uploads Folder: http://localhost:5000/uploads</li>
          <li>Current Test URL: <code>{imageUrl}</code></li>
        </ul>
      </div>

      {imageUrl && !imageUrl.includes('http://localhost:5000') && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#ffe6e6', borderRadius: '5px', color: '#d32f2f' }}>
          <h3>⚠️ Warning:</h3>
          <p>URL does not start with http://localhost:5000</p>
          <p>Make sure your image URL is: http://localhost:5000/uploads/filename.jpg</p>
        </div>
      )}
    </div>
  );
}
