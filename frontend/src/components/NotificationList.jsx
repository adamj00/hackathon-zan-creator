import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { accidentNotificationApi } from '../services/api';
import { Header } from './layout';
import { LoadingSpinner } from './ui';
import { FileText, Edit } from 'lucide-react';

const NotificationList = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await accidentNotificationApi.list();
      setNotifications(data);
    } catch (err) {
      console.error('Failed to load notifications:', err);
      setError('Nie udało się załadować listy zawiadomień');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      NEW: 'bg-gray-100 text-gray-800',
      DRAFT: 'bg-blue-100 text-blue-800',
      SUBMITTED: 'bg-green-100 text-green-800'
    };

    const labels = {
      NEW: 'Nowy',
      DRAFT: 'Szkic',
      SUBMITTED: 'Wysłany'
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('pl-PL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleCreateNew = async () => {
    try {
      const id = await accidentNotificationApi.createDraft();
      navigate(`/notifications/${id}`);
    } catch (err) {
      console.error('Failed to create draft:', err);
      alert('Nie udało się utworzyć nowego zawiadomienia.');
    }
  };

  const mainContent = (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/')}
        className="text-blue-600 hover:text-blue-800 flex items-center gap-2 mb-4"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Powrót do strony głównej
      </button>
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Moje zgłoszenia</h1>
          <p className="text-slate-600 mt-2">Zarządzaj zawiadomieniami o wypadkach przy pracy</p>
        </div>
        <button
          onClick={handleCreateNew}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm"
        >
          + Nowe zawiadomienie
        </button>
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-lg border-2 border-dashed border-slate-200 p-12 text-center">
          <div className="text-slate-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-700 mb-2">Brak zawiadomień</h3>
          <p className="text-slate-600 mb-4">Rozpocznij od utworzenia nowego zawiadomienia o wypadku</p>
          <button
            onClick={handleCreateNew}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Utwórz zawiadomienie
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Data wypadku
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Miejsce
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Utworzono
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Wysłano
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Akcje
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {notifications.map((notification) => (
                <tr key={notification.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(notification.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                    {notification.accidentDate || '-'}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900 max-w-xs truncate">
                    {notification.placeDescription || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {formatDate(notification.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {notification.submittedAt ? formatDate(notification.submittedAt) : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-3">
                      {notification.status === 'SUBMITTED' ? (
                        <button
                          onClick={() => navigate(`/notifications/${notification.id}`)}
                          className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                        >
                          <FileText className="w-4 h-4" />
                          Podgląd
                        </button>
                      ) : (
                        <button
                          onClick={() => navigate(`/notifications/${notification.id}`)}
                          className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                        >
                          <Edit className="w-4 h-4" />
                          Edytuj
                        </button>
                      )}
                      
                      {notification.explanationsCompleted ? (
                        <button
                          onClick={() => navigate(`/notifications/${notification.id}/explanations`)}
                          className="text-green-600 hover:text-green-900 flex items-center gap-1"
                        >
                          <FileText className="w-4 h-4" />
                          Podgląd wyjaśnień
                        </button>
                      ) : (
                        <button
                          onClick={() => navigate(`/notifications/${notification.id}/explanations`)}
                          className="text-purple-600 hover:text-purple-900 flex items-center gap-1"
                        >
                          <Edit className="w-4 h-4" />
                          Złóż wyjaśnienia
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <LoadingSpinner />
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
        <Header />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-red-900 mb-2">Błąd</h3>
            <p className="text-red-700 mb-4">{error}</p>
            <button
              onClick={loadNotifications}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Spróbuj ponownie
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {mainContent}
      </main>
    </div>
  );
};

export default NotificationList;
