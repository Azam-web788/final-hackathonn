import Drawer from '../component/Drawer';
import Navbar from '../component/Navbar';
import React from 'react';

export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex">
        <div className="w-64">
          <Drawer />
        </div>
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold mb-6">Profile</h1>

          <div className="bg-white rounded-lg shadow-md p-6 max-w-lg">
            <div className="flex items-center space-x-6 mb-6">
              <div>
                <h2 className="text-xl font-semibold">John Doe</h2>
                <p className="text-gray-500">johndoe@example.com</p>
                <p className="text-gray-500">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
