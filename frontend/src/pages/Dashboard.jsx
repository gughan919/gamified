import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout, isTeacher, isStudent, isAdmin } = useAuth();

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-lg shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Welcome, {user?.username}!</h1>
            <p className="text-gray-600">Role: <span className="font-semibold text-blue-600">{user?.role}</span></p>
          </div>
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Logout
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stats Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-blue-500">
            <h3 className="text-lg font-semibold mb-2">Your Progress</h3>
            <p className="text-3xl font-bold">{user?.total_xp} XP</p>
            <p className="text-gray-500 text-sm">Level {user?.level}</p>
          </div>

          {/* Role-Specific Content */}
          {isStudent && (
            <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-green-500">
              <h3 className="text-lg font-semibold mb-2">Student View</h3>
              <p className="text-gray-600">You can browse learning paths and start coding!</p>
              <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded-md w-full">
                Continue Learning
              </button>
            </div>
          )}

          {isTeacher && (
            <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-purple-500">
              <h3 className="text-lg font-semibold mb-2">Teacher Dashboard</h3>
              <p className="text-gray-600">Manage your students and track their progress.</p>
              <button className="mt-4 bg-purple-500 text-white px-4 py-2 rounded-md w-full">
                Manage Students
              </button>
            </div>
          )}

          {isAdmin && (
            <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-red-500">
              <h3 className="text-lg font-semibold mb-2">Admin Panel</h3>
              <p className="text-gray-600">Full access to platform settings and analytics.</p>
              <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded-md w-full">
                System Analytics
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
