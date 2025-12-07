import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Phone, Plus, FileText, Clock, Shield } from 'lucide-react';
import { Header } from './layout';
import { LoadingSpinner } from './ui';
import { accidentNotificationApi } from '../services/api';

const LandingPage = () => {
  const navigate = useNavigate();
  const [creatingNotification, setCreatingNotification] = useState(false);
  const [creatingExplanation, setCreatingExplanation] = useState(false);

  const handleCreateNotification = async () => {
    try {
      setCreatingNotification(true);
      const id = await accidentNotificationApi.createDraft();
      console.log('Draft created with ID:', id);
      navigate(`/notifications/${id}`);
    } catch (err) {
      console.error('Failed to create draft:', err);
      alert('Nie udało się utworzyć nowego zawiadomienia. Sprawdź połączenie z serwerem.');
    } finally {
      setCreatingNotification(false);
    }
  };

  const handleCreateExplanation = async () => {
    try {
      setCreatingExplanation(true);
      const id = await accidentNotificationApi.createDraft();
      console.log('Draft created for explanation with ID:', id);
      navigate(`/notifications/${id}/explanations`);
    } catch (err) {
      console.error('Failed to create draft for explanation:', err);
      alert('Nie udało się utworzyć nowego wyjaśnienia. Sprawdź połączenie z serwerem.');
    } finally {
      setCreatingExplanation(false);
    }
  };

  if (creatingNotification || creatingExplanation) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <LoadingSpinner />
            <p className="mt-4 text-slate-600">
              {creatingNotification ? 'Tworzenie nowego zawiadomienia...' : 'Tworzenie nowego wyjaśnienia...'}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900">
      <Header 
        onNavigateToList={() => navigate('/notifications')}
        showListLink={true}
      />
      
      {/* Government Header Banner */}
      <div className="bg-white border-b-4 border-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-700 flex items-center justify-center flex-shrink-0">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Zawiadomienie o wypadku przy pracy
                </h1>
                <p className="text-sm text-slate-600 mt-0.5">
                  dla osób prowadzących pozarolniczą działalność gospodarczą
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/notifications')}
              className="px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 border border-blue-700 transition-colors flex-shrink-0"
            >
              Moje zgłoszenia
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-5xl mx-auto">
          
          {/* Important Notice */}
          <div className="bg-red-50 border-l-4 border-red-600 p-5 mb-6 shadow-sm">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h2 className="font-bold text-red-900 mb-2">Ważne informacje w przypadku wypadku</h2>
                <p className="text-sm text-red-800 mb-3 leading-relaxed">
                  W razie wypadku najpierw wezwij pomoc, zabezpiecz miejsce zdarzenia i udziel pierwszej pomocy poszkodowanemu.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  <div className="bg-white p-3 border border-red-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Phone className="w-4 h-4 text-red-600" />
                      <span className="text-xs font-medium text-slate-700">Numer alarmowy</span>
                    </div>
                    <a href="tel:112" className="text-2xl font-bold text-red-600 hover:underline">112</a>
                  </div>
                  <div className="bg-white p-3 border border-blue-200">
                    <div className="flex items-center gap-2 mb-1">
                      <Phone className="w-4 h-4 text-blue-700" />
                      <span className="text-xs font-medium text-slate-700">Państwowa Inspekcja Pracy</span>
                    </div>
                    <a href="tel:+48224749900" className="text-lg font-bold text-blue-700 hover:underline">22 474 99 00</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Zawiadomienie Button */}
            <div className="bg-white border-2 border-blue-700 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-700 px-6 py-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-6 h-6" />
                  Zawiadomienie o wypadku
                </h2>
              </div>
              <div className="p-6">
                <p className="text-slate-700 mb-4 leading-relaxed text-sm">
                  Formularz zgłoszenia wypadku przy pracy do ZUS. Wypełnienie zajmuje około 15-20 minut.
                  Dane są zapisywane automatycznie.
                </p>
                <button
                  onClick={handleCreateNotification}
                  disabled={creatingNotification}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-blue-700 text-white font-bold hover:bg-blue-800 transition-colors border-b-4 border-blue-900 active:border-b-2 active:mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                  <Plus className="w-6 h-6" />
                  Utwórz zawiadomienie
                </button>
              </div>
            </div>

            {/* Wyjaśnienia Button */}
            <div className="bg-white border-2 border-purple-700 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-purple-700 px-6 py-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-6 h-6" />
                  Wyjaśnienia osoby poszkodowanej
                </h2>
              </div>
              <div className="p-6">
                <p className="text-slate-700 mb-4 leading-relaxed text-sm">
                  Formularz wyjaśnień dotyczących przebiegu wypadku, organizacji pracy i okoliczności zdarzenia.
                </p>
                <button
                  onClick={handleCreateExplanation}
                  disabled={creatingExplanation}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-purple-700 text-white font-bold hover:bg-purple-800 transition-colors border-b-4 border-purple-900 active:border-b-2 active:mt-0.5 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                  <Plus className="w-6 h-6" />
                  Utwórz wyjaśnienia
                </button>
              </div>
            </div>
          </div>

          {/* Information Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white border border-slate-300 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-blue-700" />
                <h3 className="font-bold text-slate-900 text-sm">Prosty formularz</h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Formularz podzielony jest na sekcje tematyczne. System prowadzi Cię krok po kroku przez proces zgłoszenia.
              </p>
            </div>

            <div className="bg-white border border-slate-300 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-blue-700" />
                <h3 className="font-bold text-slate-900 text-sm">Automatyczny zapis</h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Wprowadzone dane są zapisywane na bieżąco. Możesz przerwać wypełnianie i wrócić do formularza później.
              </p>
            </div>

            <div className="bg-white border border-slate-300 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-blue-700" />
                <h3 className="font-bold text-slate-900 text-sm">Zgodność z przepisami</h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Formularz jest zgodny z wymogami ZUS i uwzględnia wszystkie wymagane informacje prawne.
              </p>
            </div>
          </div>

          {/* System Information */}
          <div className="bg-white border border-slate-300 shadow-sm mb-6">
            <div className="bg-slate-50 border-b border-slate-300 px-6 py-3">
              <h2 className="text-base font-bold text-slate-900">O systemie</h2>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                System umożliwia elektroniczne tworzenie i zarządzanie zawiadomieniami o wypadkach przy pracy.
                Formularz został zaprojektowany z myślą o osobach prowadzących pozarolniczą działalność gospodarczą.
              </p>
              <ul className="space-y-3 mb-5">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-blue-700 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-sm text-slate-700">
                    Formularz prowadzi krok po kroku przez proces wypełniania zawiadomienia
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-blue-700 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-sm text-slate-700">
                    Dane są zapisywane automatycznie na każdym kroku
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-blue-700 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-sm text-slate-700">
                    Możliwość edycji i uzupełnienia zawiadomienia w dowolnym momencie
                  </span>
                </li>
              </ul>
              <div className="bg-blue-50 border-l-4 border-blue-700 p-4">
                <p className="text-sm text-slate-800">
                  <strong className="font-bold">Wsparcie techniczne:</strong> W przypadku problemów z wypełnianiem formularza
                  skontaktuj się z administratorem systemu.
                </p>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center text-xs text-slate-600 py-4 border-t border-slate-300">
            <p>Zakład Ubezpieczeń Społecznych | System zgłaszania wypadków przy pracy</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
