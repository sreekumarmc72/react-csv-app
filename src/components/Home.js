import React from 'react';

const Home = ({ onLogout }) => {
  const generateCSV = () => {
    // Dummy data for CSV
    const data = [
      ['Name', 'Age', 'City'],
      ['John Doe', '25', 'New York'],
      ['Jane Smith', '30', 'London'],
      ['Bob Johnson', '35', 'Tokyo'],
      ['Alice Brown', '28', 'Paris'],
      ['Charlie Wilson', '32', 'Sydney']
    ];

    // Convert data to CSV string
    const csvContent = data.map(row => 
      row.map(field => `"${field}"`).join(',')
    ).join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'dummy_data.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Welcome to the Home Page</h1>
        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </header>
      
      <main className="home-main">
        <div className="csv-section">
          <h2>Download Sample Data</h2>
          <p>Click the button below to download a CSV file with sample data.</p>
          <button className="download-button" onClick={generateCSV}>
            Download CSV
          </button>
        </div>
        
        <div className="info-section">
          <h3>CSV File Contents:</h3>
          <ul>
            <li><strong>Name:</strong> Sample names (John Doe, Jane Smith, etc.)</li>
            <li><strong>Age:</strong> Sample ages (25, 30, etc.)</li>
            <li><strong>City:</strong> Sample cities (New York, London, etc.)</li>
          </ul>
          <p>The file will be downloaded as "dummy_data.csv"</p>
        </div>
      </main>
    </div>
  );
};

export default Home;