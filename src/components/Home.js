import React from 'react';

const Home = ({ onLogout }) => {
  const downloadAccountStatement = () => {
    // Download the XLSX file from public folder
    const link = document.createElement('a');
    link.href = '/raw_bank_statement_example.xlsx';
    link.download = 'account_statement.xlsx';
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
          <h2>Download Account Statement</h2>
          <p>Click the button below to download your account statement in XLSX format.</p>
          <button className="download-button" onClick={downloadAccountStatement}>
            Download Account Statement
          </button>
        </div>

        <div className="info-section">
          <h3>Account Statement File:</h3>
          <ul>
            <li><strong>Format:</strong> Microsoft Excel XLSX</li>
            <li><strong>Source:</strong> Raw bank statement data</li>
            <li><strong>Content:</strong> Transaction details and account information</li>
          </ul>
          <p>The file will be downloaded as "account_statement.xlsx"</p>
        </div>
      </main>
    </div>
  );
};

export default Home;