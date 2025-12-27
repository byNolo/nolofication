import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNotification } from '../utils/api';
import Button from '../components/Button';
import Card from '../components/Card';

const NotificationLinkTree = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotification = async () => {
      try {
        const data = await getNotification(id);
        setNotification(data);
      } catch (err) {
        console.error('Error fetching notification:', err);
        setError('Failed to load notification details.');
      } finally {
        setLoading(false);
      }
    };

    fetchNotification();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto mt-8 px-4">
        <Card className="p-6 text-center">
          <h2 className="text-xl font-bold text-red-500 mb-4">Error</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </Card>
      </div>
    );
  }

  if (!notification) return null;

  return (
    <div className="max-w-2xl mx-auto mt-8 px-4">
      <Card className="p-8 text-center">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">{notification.title}</h1>
          <p className="text-sm text-gray-400 mb-4">
            From {notification.site_name} • {new Date(notification.created_at).toLocaleString()}
          </p>
          <div className="bg-black/20 p-4 rounded-lg text-left border border-[#2a2f31]">
            <p className="text-gray-300 whitespace-pre-wrap">{notification.message}</p>
          </div>
        </div>

        <div className="space-y-4">
          {notification.target_url && (
            <a 
              href={notification.target_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button variant="primary" className="w-full py-3 text-lg">
                Go to {notification.site_name}
              </Button>
            </a>
          )}

          <Button 
            variant="secondary" 
            className="w-full py-3"
            onClick={() => navigate(`/preferences/sites/${notification.site_id}`)}
          >
            Manage Notification Preferences
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NotificationLinkTree;
