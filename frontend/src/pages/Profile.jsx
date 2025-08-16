import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Profile = () => {
  //   const [user, setUser] = useState(null);
  //   const [tokenList, setTokenList] = useState([]);
  //   const [validity, setValidity] = useState('1h');
  //   const token = localStorage.getItem('token');

  //   useEffect(() => {
  //     const fetchProfile = async () => {
  //       try {
  //         const res = await axios.get('http://localhost:8000/api/profile', {
  //           headers: { Authorization: `Bearer ${token}` }
  //         });
  //         setUser(res.data.user);
  //       } catch (err) {
  //         console.error('Error fetching profile:', err);
  //       }
  //     };

  //     const fetchTokens = async () => {
  //       try {
  //         const res = await axios.get('http://localhost:8000/api/list', {
  //           headers: { Authorization: `Bearer ${token}` }
  //         });
  //         setTokenList(res.data);
  //       } catch (err) {
  //         console.error('Error fetching tokens:', err);
  //       }
  //     };

  //     if (token) {
  //       fetchProfile();
  //       fetchTokens();
  //     }
  //   }, [token]);

  //   const handleGenerateToken = async () => {
  //     try {
  //       const res = await axios.post(
  //         'http://localhost:8000/api/create',
  //         { name: "Generated Token", duration: validity },
  //         { headers: { Authorization: `Bearer ${token}` } }
  //       );
  //       setTokenList([...tokenList, res.data]);
  //     } catch (err) {
  //       console.error('Error generating token:', err);
  //     }
  //   };

  //   const handleDeleteToken = async (id) => {
  //     try {
  //       await axios.delete(`http://localhost:8000/api/delete/${id}`, {
  //         headers: { Authorization: `Bearer ${token}` }
  //       });
  //       setTokenList(tokenList.filter((t) => t.id !== id));
  //     } catch (err) {
  //       console.error('Error deleting token:', err);
  //     }
  //   };

  //   return (
  //     <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded">
  //       <h2 className="text-2xl font-bold mb-4">User Profile</h2>

  //       {!user ? (
  //         <p>Loading...</p>
  //       ) : (
  //         <>
  //           <p><strong>Name:</strong> {user.name}</p>
  //           <p><strong>Email:</strong> {user.email}</p>
  //           <p><strong>Organisation:</strong> {user.organisation}</p>
  //         </>
  //       )}

  //       <div className="mt-6">
  //         <label className="block mb-2 font-medium">Select Token Validity:</label>
  //         <select
  //           className="border p-2 rounded w-full md:w-1/2"
  //           value={validity}
  //           onChange={(e) => setValidity(e.target.value)}
  //         >
  //           <option value="1h">1 Hour</option>
  //           <option value="2h">2 Hours</option>
  //           <option value="4h">4 Hours</option>
  //           <option value="6h">6 Hours</option>
  //           <option value="12h">12 Hours</option>
  //           <option value="1d">1 Day</option>
  //           <option value="7d">1 Week</option>
  //           <option value="30d">1 Month</option>
  //         </select>
  //         <button
  //           className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
  //           onClick={handleGenerateToken}
  //         >
  //           Generate Token
  //         </button>
  //       </div>

  //       <div className="mt-6">
  //         <h3 className="text-xl font-semibold mb-2">Generated Tokens</h3>
  //         {tokenList.length === 0 ? (
  //           <p>No tokens generated yet.</p>
  //         ) : (
  //           <ul className="list-disc pl-5">
  //             {tokenList.map((tokenItem, index) => (
  //               <li key={index} className="mb-4">
  //                 <div>
  //                   <strong>Token:</strong> {tokenItem.token} <br />
  //                   <strong>Expires At:</strong> {new Date(tokenItem.expires_at).toLocaleString()}
  //                   <br />
  //                   <button
  //                     className="mt-2 bg-red-500 text-white px-2 py-1 rounded"
  //                     onClick={() => handleDeleteToken(tokenItem.id)}
  //                   >
  //                     Delete
  //                   </button>
  //                 </div>
  //               </li>
  //             ))}
  //           </ul>
  //         )}
  //       </div>
  //     </div>
  //   );
  // };

  const [tokenList, setTokenList] = useState([]);
  const [validity, setValidity] = useState('1h');
  const [loading, setLoading] = useState(false);
  const [showTokens, setShowTokens] = useState(false);

  const jwtToken = localStorage.getItem('token');

  const apiToken = localStorage.getItem('api_token'); // This is API token


  const fetchTokens = async () => {
    const apiToken = localStorage.getItem('api_token'); // ✅ should belong to current user
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/api/list', {
        params: { token: apiToken },
      });
      setTokenList(res.data);
    } catch (err) {
      console.error('Error fetching tokens:', err);
    } finally {
      setLoading(false);
    }
  };      



  const generateToken = async () => {
    try {
      const res = await axios.post(
        'http://localhost:8000/api/create',
        { name: `Token ${Date.now()}`, duration: validity },
        { params: { token: jwtToken } }
      );
      const newApiToken = res.data.token;
      localStorage.setItem("api_token", newApiToken); // ✅ store API token
      setTokenList([...tokenList, res.data]);

    } catch (err) {
      console.error('Error generating token:', err);
    }
  };

  const deleteToken = async (id) => {
    const apiToken = localStorage.getItem('api_token');
    try {
      await axios.delete(`http://localhost:8000/api/delete/${id}`, {
        params: { token: apiToken },
      });
      setTokenList(tokenList.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Error deleting token:', err);
    }
  };


  // 🔁 Fetch tokens when section is shown
  useEffect(() => {
    if (showTokens && jwtToken) {
      fetchTokens();
    }
  }, [showTokens]);

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6">API Token Manager</h2>

      <div className="mb-6">
        <label className="block font-medium mb-1">Select Token Validity:</label>
        <select
          className="w-full md:w-1/2 border p-2 rounded"
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
        >
          <option value="1h">1 Hour</option>
          <option value="2h">2 Hours</option>
          <option value="6h">6 Hours</option>
          <option value="12h">12 Hours</option>
          <option value="1d">1 Day</option>
          <option value="7d">1 Week</option>
          <option value="30d">1 Month</option>
        </select>
        <button
          onClick={generateToken}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Generate Token
        </button>
      </div>

      <button
        onClick={() => setShowTokens(!showTokens)}
        className="mb-4 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded"
      >
        {showTokens ? 'Hide API Tokens' : 'Show API Tokens'}
      </button>

      {showTokens && (
        <div className="mt-4 p-4 bg-gray-50 border rounded shadow-inner">
          <h3 className="text-lg font-semibold mb-3">Generated Tokens</h3>
          {loading ? (
            <p>Loading tokens...</p>
          ) : tokenList.length === 0 ? (
            <p>No tokens generated yet.</p>
          ) : (
            <ul className="space-y-4">
              {tokenList.map((t) => (
                <li key={t.id} className="p-4 border rounded bg-white shadow-sm">
                  <p className="text-sm break-all">
                    <strong>Token:</strong> {t.token}
                  </p>
                  <p className="text-sm">
                    <strong>Expires At:</strong>{' '}
                    {new Date(t.expires_at).toLocaleString()}
                  </p>
                  <button
                    onClick={() => deleteToken(t.id)}
                    className="mt-2 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};


export default Profile;
