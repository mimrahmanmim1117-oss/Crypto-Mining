// src/components/ProtectedPage.tsx
import React, { useEffect, useState } from 'react';

interface ProtectedPageProps {
  token: string;
}

const ProtectedPage: React.FC<ProtectedPageProps> = ({ token }) => {
  const [protectedData, setProtectedData] = useState<any>(null);

  useEffect(() => {
    const fetchProtectedData = async () => {
  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const response = await fetch(`${API_BASE}/protected`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`, // Send the token in the header
        },
      });

      const data = await response.json();
      setProtectedData(data);
    };

    fetchProtectedData();
  }, [token]);

  return (
    <div>
      <h2>Protected Data</h2>
      {protectedData ? (
        <div>{JSON.stringify(protectedData)}</div>
      ) : (
        <p>Loading protected data...</p>
      )}
    </div>
  );
};

export default ProtectedPage;
