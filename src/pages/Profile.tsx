import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-600 via-purple-500 to-pink-400">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="bg-white/80 backdrop-blur-lg rounded-lg shadow-lg p-8 w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-blue-700">Profile</h2>
          <div className="mb-4">
            <span className="font-semibold">Email:</span> {user?.email}
          </div>
          {/* Add more user info and edit functionality here */}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
