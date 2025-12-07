import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, FileDown, FileText, AlertTriangle } from 'lucide-react';
import { accidentNotificationApi } from '../../services/api';

const SummaryForm = ({ formData, draftId, progress }) => {
  const [downloading, setDownloading] = useState(false);
  const [additionalDocuments, setAdditionalDocuments] = useState(null);
  const [loadingDocuments, setLoadingDocuments] = useState(true);

  // Fetch summary with additional documents
  useEffect(() => {
    const fetchSummary = async () => {
      if (!draftId) {
        setLoadingDocuments(false);
        return;
      }
      
      try {
        setLoadingDocuments(true);
        const summary = await accidentNotificationApi.getSummary(draftId);
        setAdditionalDocuments(summary.additionalDocuments || []);
      } catch (err) {
        console.error('Failed to fetch summary:', err);
        setAdditionalDocuments([]);
      } finally {
        setLoadingDocuments(false);
      }
    };

    fetchSummary();
  }, [draftId]);

  // Calculate incomplete sections
  const incompleteSectionsCount = progress ? [
    !progress.injuredPersonCompleted,
    !progress.businessInfoCompleted,
    !progress.reporterCompleted,
    !progress.accidentDetailsCompleted,
    !progress.machineCompleted,
    !progress.witnessesCompleted,
    !progress.proceedingCompleted
  ].filter(Boolean).length : 0;

  const isReadyToSubmit = incompleteSectionsCount === 0;

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      const blob = await accidentNotificationApi.downloadPdf(draftId);
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `accident_notification_${draftId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('Failed to download PDF:', err);
      alert('Nie udało się pobrać pliku PDF. Sprawdź czy zgłoszenie istnieje.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6 text-center py-10">
      <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${
        isReadyToSubmit ? 'bg-green-100' : 'bg-yellow-100'
      }`}>
        {isReadyToSubmit ? (
          <CheckCircle className="h-10 w-10 text-green-600" aria-hidden="true" />
        ) : (
          <AlertCircle className="h-10 w-10 text-yellow-600" aria-hidden="true" />
        )}
      </div>
      <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
        {isReadyToSubmit ? 'Gotowe do wysłania' : 'Formularz niekompletny'}
      </h3>
      <p className="text-slate-500 max-w-lg mx-auto">
        {isReadyToSubmit ? (
          <>
            Twoje zgłoszenie zostało skompletowane. Możesz jeszcze raz przejrzeć sekcje klikając w 
            nawigację po lewej stronie, lub wysłać formularz do ZUS.
          </>
        ) : (
          <>
            Niektóre sekcje wymagają uzupełnienia. Sprawdź ikonki w nawigacji po lewej stronie - 
            zielona oznacza ukończoną sekcję.
          </>
        )}
      </p>
      
      {draftId && (
        <div className="bg-blue-50 p-4 rounded-lg max-w-2xl mx-auto border border-blue-200">
          <p className="text-sm text-blue-900">
            ID szkicu: <strong>#{draftId}</strong>
          </p>
        </div>
      )}

      {/* Only show incomplete sections if there are any */}
      {incompleteSectionsCount > 0 && progress && (
        <div className="bg-amber-50 p-6 rounded-lg max-w-2xl mx-auto border border-amber-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div className="flex-1 text-left">
              <h4 className="font-semibold text-amber-900 mb-3">
                Niekompletne sekcje ({incompleteSectionsCount})
              </h4>
              <ul className="space-y-2 text-sm text-amber-800">
                {!progress.injuredPersonCompleted && (
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Dane osoby poszkodowanej
                  </li>
                )}
                {!progress.businessInfoCompleted && (
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Dane płatnika składek
                  </li>
                )}
                {!progress.reporterCompleted && (
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Dane zgłaszającego
                  </li>
                )}
                {!progress.accidentDetailsCompleted && (
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Szczegóły wypadku
                  </li>
                )}
                {!progress.machineCompleted && (
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Maszyna/urządzenie
                  </li>
                )}
                {!progress.witnessesCompleted && (
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Świadkowie
                  </li>
                )}
                {!progress.proceedingCompleted && (
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Postępowanie
                  </li>
                )}
              </ul>
              <p className="text-xs text-amber-700 mt-3">
                Użyj nawigacji po lewej stronie aby uzupełnić brakujące informacje
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8">
        <button
          onClick={handleDownloadPdf}
          disabled={downloading}
          className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          <FileDown className="h-6 w-6" />
          {downloading ? 'Generowanie PDF...' : 'Generuj w formacie PDF'}
        </button>
      </div>
      
      <div className="bg-slate-50 p-6 rounded-lg text-left max-w-2xl mx-auto mt-8 border border-slate-200">
        <h4 className="font-semibold mb-4">Podsumowanie danych:</h4>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li>
            Poszkodowany: <strong>
              {formData.injuredPerson.firstName} {formData.injuredPerson.lastName}
            </strong>
          </li>
          <li>
            Płatnik: <strong>{formData.businessInfo.businessName || '-'}</strong>
          </li>
          <li>
            Data wypadku: <strong>{formData.accidentDetails.accidentDate || '-'}</strong>
          </li>
          <li>
            Maszyna użyta: <strong>{formData.accidentDetails.machineInvolved ? 'Tak' : 'Nie'}</strong>
          </li>
          {formData.accidentDetails.machineInvolved && formData.machine.name && (
            <li>
              Nazwa maszyny: <strong>{formData.machine.name}</strong>
            </li>
          )}
          <li>
            Liczba świadków: <strong>{formData.witnesses.length}</strong>
          </li>
        </ul>
      </div>

      {/* Additional Documents Section */}
      <div className="max-w-2xl mx-auto mt-8">
        <div className="bg-white border-2 border-blue-700 rounded-lg overflow-hidden">
          <div className="bg-blue-700 px-6 py-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Dokumenty, które powinieneś dołączyć do zgłoszenia
            </h3>
          </div>
          
          <div className="p-6">
            {loadingDocuments ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-700 border-t-transparent"></div>
                <p className="text-sm text-slate-600 mt-3">Sprawdzanie wymaganych dokumentów...</p>
              </div>
            ) : additionalDocuments && additionalDocuments.length > 0 ? (
              <div className="space-y-4">
                {additionalDocuments.map((doc, index) => (
                  <div 
                    key={doc.code || index}
                    className={`border-l-4 p-4 rounded-r-lg ${
                      doc.required 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-blue-500 bg-blue-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {doc.required ? (
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                            doc.required 
                              ? 'bg-red-600 text-white' 
                              : 'bg-blue-600 text-white'
                          }`}>
                            {doc.required ? 'WYMAGANY' : 'REKOMENDOWANY'}
                          </span>
                          <h4 className="font-bold text-slate-900">{doc.name}</h4>
                        </div>
                        
                        {doc.description && (
                          <p className="text-sm text-slate-700 mb-2">
                            <strong>Co to jest:</strong> {doc.description}
                          </p>
                        )}
                        
                        {doc.reason && (
                          <p className="text-sm text-slate-700">
                            <strong>Dlaczego:</strong> {doc.reason}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="bg-slate-50 border border-slate-300 p-4 rounded-lg mt-6">
                  <p className="text-sm text-slate-700">
                    <strong>Uwaga:</strong> Dokumenty te należy przygotować i dołączyć do zgłoszenia 
                    zgodnie z instrukcjami ZUS. System ZANT służy wyłącznie do elektronicznego wypełnienia formularza.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-green-900 leading-relaxed">
                      Na podstawie podanych informacji nie wykryliśmy dodatkowych dokumentów do dołączenia. 
                      ZUS może jednak poprosić Cię o dodatkowe wyjaśnienia w trakcie postępowania.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryForm;