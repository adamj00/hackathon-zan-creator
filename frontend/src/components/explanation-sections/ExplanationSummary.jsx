import React from 'react';
import { CheckCircle, AlertCircle, Home } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

const ExplanationSummary = ({ formData, onFinish, onBack }) => {
  const getSectionStatus = (section) => {
    if (!section) return 'empty';
    
    // Check if section has any meaningful data
    const hasData = Object.values(section).some(value => {
      if (typeof value === 'boolean') return true;
      if (typeof value === 'string') return value.length > 0;
      if (Array.isArray(value)) return value.length > 0;
      if (typeof value === 'object' && value !== null) {
        return Object.values(value).some(v => v !== null && v !== undefined && v !== '');
      }
      return false;
    });
    
    return hasData ? 'completed' : 'empty';
  };

  const sections = [
    {
      title: 'Praca i przebieg zdarzenia',
      key: 'workAndCourse',
      fields: [
        { label: 'Czynności przed wypadkiem', value: formData.workAndCourse?.activitiesBeforeAccident },
        { label: 'Sekwencja zdarzeń', value: formData.workAndCourse?.sequenceOfEvents },
        { label: 'Okoliczności', value: formData.workAndCourse?.circumstancesDescription },
        { label: 'Przyczyny', value: formData.workAndCourse?.causeDescription },
        { label: 'Użyto maszyny', value: formData.workAndCourse?.usedMachine ? 'Tak' : 'Nie' },
        { label: 'Środki ochrony', value: formData.workAndCourse?.usedProtectiveMeasures ? 'Tak' : 'Nie' }
      ]
    },
    {
      title: 'Organizacja pracy i BHP',
      key: 'organizationAndBhp',
      fields: [
        { label: 'Asekuracja', value: formData.organizationAndBhp?.usedBelaying ? 'Tak' : 'Nie' },
        { label: 'Praca samodzielna', value: formData.organizationAndBhp?.jobCanBeDoneAlone ? 'Tak' : 'Nie' },
        { label: 'Przestrzeganie BHP', value: formData.organizationAndBhp?.bhpFollowed ? 'Tak' : 'Nie' },
        { label: 'Przygotowanie zawodowe', value: formData.organizationAndBhp?.hasProfessionalPreparation ? 'Tak' : 'Nie' },
        { label: 'Szkolenie BHP', value: formData.organizationAndBhp?.tookBhpTraining ? 'Tak' : 'Nie' },
        { label: 'Ocena ryzyka', value: formData.organizationAndBhp?.hasRiskAssessment ? 'Tak' : 'Nie' }
      ]
    },
    {
      title: 'Stan poszkodowanego i organy',
      key: 'stateAndAuthorities',
      fields: [
        { label: 'Pod wpływem alkoholu', value: formData.stateAndAuthorities?.wasIntoxicated ? 'Tak' : 'Nie' },
        { label: 'Pod wpływem środków odurzających', value: formData.stateAndAuthorities?.wasUnderInfluence ? 'Tak' : 'Nie' },
        { label: 'Poddany badaniu', value: formData.stateAndAuthorities?.wasTested ? 'Tak' : 'Nie' },
        { label: 'Postępowania organów', value: formData.stateAndAuthorities?.authoritiesInvolved ? 'Tak' : 'Nie' },
        { 
          label: 'Liczba postępowań', 
          value: formData.stateAndAuthorities?.authorityProceedings?.length || 0 
        }
      ]
    },
    {
      title: 'Leczenie i zwolnienie lekarskie',
      key: 'medicalAndSickLeave',
      fields: [
        { label: 'Pomoc medyczna', value: formData.medicalAndSickLeave?.medicalHelpProvided ? 'Tak' : 'Nie' },
        { label: 'Nazwa placówki', value: formData.medicalAndSickLeave?.facilityName },
        { label: 'Rozpoznany uraz', value: formData.medicalAndSickLeave?.diagnosedInjury },
        { label: 'Okres niezdolności', value: formData.medicalAndSickLeave?.incapacityPeriod },
        { label: 'L4 w dniu wypadku', value: formData.medicalAndSickLeave?.wasOnSickLeaveThatDay ? 'Tak' : 'Nie' }
      ]
    }
  ];

  const allSectionsCompleted = sections.every(
    section => getSectionStatus(formData[section.key]) === 'completed'
  );

  const incompleteSections = sections.filter(
    section => getSectionStatus(formData[section.key]) === 'empty'
  );

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Podsumowanie wyjaśnień"
        description="Przejrzyj uzupełnione informacje przed zakończeniem"
      />

      {/* Overall Status */}
      <div className={`p-6 rounded-lg border-2 ${
        allSectionsCompleted 
          ? 'bg-green-50 border-green-200' 
          : 'bg-yellow-50 border-yellow-200'
      }`}>
        <div className="flex items-center gap-3">
          {allSectionsCompleted ? (
            <>
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <h3 className="text-lg font-semibold text-green-900">
                  Wszystkie sekcje zostały uzupełnione
                </h3>
                <p className="text-sm text-green-700">
                  Wyjaśnienia są kompletne i gotowe do zapisania
                </p>
              </div>
            </>
          ) : (
            <>
              <AlertCircle className="w-8 h-8 text-yellow-600" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-900">
                  Niektóre sekcje mogą być niekompletne
                </h3>
                <p className="text-sm text-yellow-700">
                  Możesz wrócić i uzupełnić brakujące informacje
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Incomplete Sections Warning */}
      {incompleteSections.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-amber-900 mb-2">
                Niekompletne sekcje ({incompleteSections.length})
              </h4>
              <ul className="space-y-1">
                {incompleteSections.map((section) => (
                  <li key={section.key} className="text-sm text-amber-800 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    {section.title}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-amber-700 mt-3">
                Użyj przycisku "Wróć do edycji" aby uzupełnić brakujące informacje
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Section Summaries */}
      <div className="space-y-4">
        {sections.map((section, index) => {
          const status = getSectionStatus(formData[section.key]);
          
          return (
            <div 
              key={section.key}
              className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    status === 'completed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {status === 'completed' ? (
                      <CheckCircle size={18} />
                    ) : (
                      <span className="text-sm font-bold">{index + 1}</span>
                    )}
                  </div>
                  <h4 className="font-semibold text-slate-900">{section.title}</h4>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  status === 'completed' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {status === 'completed' ? 'Uzupełnione' : 'Puste'}
                </span>
              </div>

              <div className="ml-11 space-y-2">
                {section.fields.map((field, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-slate-600">{field.label}:</span>
                    <span className="font-medium text-slate-900 max-w-md truncate text-right">
                      {field.value || '-'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-6 border-t border-slate-200">
        <button
          onClick={onBack}
          className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
        >
          Wróć do edycji
        </button>
        <button
          onClick={onFinish}
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm transition-colors flex items-center justify-center gap-2"
        >
          <Home size={20} />
          Zakończ i wróć do głównej
        </button>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Informacja:</strong> Wszystkie wprowadzone dane zostały zapisane automatycznie. 
          Możesz wrócić do wyjaśnień w dowolnym momencie, aby je edytować.
        </p>
      </div>
    </div>
  );
};

export default ExplanationSummary;
