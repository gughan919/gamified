import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

const VerifyEmail = () => {
  const { uid, token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading'); // loading, success, error

  useEffect(() => {
    const verify = async () => {
      try {
        await api.get(`/auth/verify-email/${uid}/${token}/`);
        setStatus('success');
        setTimeout(() => navigate('/login'), 5000);
      } catch (error) {
        setStatus('error');
      }
    };
    verify();
  }, [uid, token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
        {status === 'loading' && (
          <div className="flex flex-col items-center">
            <Loader2 className="h-12 w-12 text-blue-500 animate-spin mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Verifying Email...</h2>
            <p className="text-gray-600 mt-2">Please wait while we confirm your email address.</p>
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center">
            <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Email Verified!</h2>
            <p className="text-gray-600 mt-2">Your email has been successfully verified. Redirecting to login in 5 seconds...</p>
            <Link to="/login" className="mt-6 text-blue-600 font-medium hover:underline">
              Click here to login now
            </Link>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center">
            <XCircle className="h-12 w-12 text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Verification Failed</h2>
            <p className="text-gray-600 mt-2">The verification link is invalid or has expired.</p>
            <Link to="/register" className="mt-6 text-blue-600 font-medium hover:underline">
              Try registering again
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
