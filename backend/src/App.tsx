import React, { useEffect, useState } from 'react';
import axios, { AxiosResponse, AxiosError } from 'axios';

const App: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Fetch data from backend API when the component mounts
  useEffect(() => {
    axios
      .get('http://localhost:5000/api/dashboard/home') // Your backend API endpoint
      .then((response: AxiosResponse) => {
        // AxiosResponse contains data from the backend
        setDashboardData(response.data);
      })
      .catch((error: AxiosError) => {
        // Handle errors from the request
        if (error.response) {
          // The request was made and the server responded with a status code outside the 2xx range
          setErrorMessage(`Server Error: ${error.response.status} - ${error.response.statusText}`);
          console.error('Response error:', error.response);
        } else if (error.request) {
          // The request was made but no response was received
          setErrorMessage('No response received from the server.');
          console.error('Request error:', error.request);
        } else {
          // Something happened in setting up the request
          setErrorMessage(`Error: ${error.message}`);
          console.error('General error:', error.message);
        }
      })
      .finally(() => {
        // Regardless of success or failure, set loading to false
        setLoading(false);
      });
  }, []); // Empty array means the effect runs once on mount (like componentDidMount)

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Dashboard</h1>
      {errorMessage && (
        <div style={{ color: 'red' }}>
          <strong>Error:</strong> {errorMessage}
        </div>
      )}
      <p>Total Users: {dashboardData?.totalUsers}</p>
      <p>Total Transactions: {dashboardData?.totalTransactions}</p>
      {/* Add more data rendering here */}
    </div>
  );
};

export default App;
