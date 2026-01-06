import React, { useState, useEffect } from 'react';

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const url = 'https://api.github.com/users';

  const getUsers = async () => {
    try {
      const response = await fetch(url);
      const data = await response.json();
      setUsers(data.slice(0,16));
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      {/* Header Section */}
      <header className="max-w-6xl mx-auto mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
          GitHub Directory
        </h1>
        <p className="text-slate-600 text-lg">
          Fetching real-time user data using React useEffect Hooks
        </p>
        <div className="mt-4 h-1 w-20 bg-indigo-600 mx-auto rounded-full"></div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto">
        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {users.map((user) => {
              const { id, login, avatar_url, html_url } = user;
              return (
                <div 
                  key={id} 
                  className="group bg-white rounded-xl shadow-sm border border-slate-200 p-5 transition-all duration-300 hover:shadow-md hover:-translate-y-1 flex items-center space-x-4"
                >
                  {/* Avatar with Ring Effect */}
                  <img 
                    src={avatar_url} 
                    alt={login} 
                    className="w-16 h-16 rounded-full ring-2 ring-slate-100 group-hover:ring-indigo-100 transition-all"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-bold text-slate-800 capitalize truncate">
                      {login}
                    </h4>
                    <a 
                      href={html_url} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors block truncate"
                    >
                      View Profile
                    </a>
                  </div>

                  {/* Subtle Arrow Icon (Appears on Hover) */}
                  <div className="text-slate-300 group-hover:text-indigo-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;