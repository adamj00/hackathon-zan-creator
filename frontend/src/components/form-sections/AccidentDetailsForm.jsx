import React from 'react';
import { Input, SectionHeader } from '../ui';

const AccidentDetailsForm = ({ data, updateSection, errors = {} }) => {
  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Szczegóły Wypadku" 
        description="Kluczowe informacje o zdarzeniu." 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          label="Data wypadku" 
          type="date" 
          value={data.accidentDate} 
          onChange={(e) => updateSection('accidentDetails', 'accidentDate', e.target.value)}
          error={errors['accidentDetails.accidentDate']}
          required
        />
        <Input 
          label="Godzina" 
          type="time" 
          value={data.accidentTime} 
          onChange={(e) => updateSection('accidentDetails', 'accidentTime', e.target.value)}
          error={errors['accidentDetails.accidentTime']}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          label="Planowane rozpoczęcie pracy" 
          type="time" 
          value={data.plannedWorkStartTime} 
          onChange={(e) => updateSection('accidentDetails', 'plannedWorkStartTime', e.target.value)}
          error={errors['accidentDetails.plannedWorkStartTime']}
          required
        />
        <Input 
          label="Planowane zakończenie pracy" 
          type="time" 
          value={data.plannedWorkEndTime} 
          onChange={(e) => updateSection('accidentDetails', 'plannedWorkEndTime', e.target.value)}
          error={errors['accidentDetails.plannedWorkEndTime']}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Miejsce wypadku *
        </label>
        <textarea 
          className={`block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ${
            errors['accidentDetails.accidentPlace'] ? 'ring-red-500 focus:ring-red-600' : 'ring-slate-300 focus:ring-blue-600'
          } placeholder:text-slate-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6`}
          rows={3}
          value={data.placeDescription}
          onChange={(e) => updateSection('accidentDetails', 'placeDescription', e.target.value)}
        />
        {errors['accidentDetails.accidentPlace'] && (
          <p className="mt-1 text-sm text-red-600">{errors['accidentDetails.accidentPlace']}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Rodzaj urazów *
        </label>
        <textarea 
          className={`block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ${
            errors['accidentDetails.injuryDescription'] ? 'ring-red-500 focus:ring-red-600' : 'ring-slate-300 focus:ring-blue-600'
          } placeholder:text-slate-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6`}
          rows={3}
          value={data.injuriesDescription}
          onChange={(e) => updateSection('accidentDetails', 'injuriesDescription', e.target.value)}
        />
        {errors['accidentDetails.injuryDescription'] && (
          <p className="mt-1 text-sm text-red-600">{errors['accidentDetails.injuryDescription']}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Szczegółowy opis okoliczności i przyczyn *
        </label>
        <p className="text-xs text-slate-500 mb-2">
          Opisz co się stało, dlaczego, i jakie były konsekwencje.
        </p>
        <textarea 
          className={`block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ${
            errors['accidentDetails.accidentCircumstances'] ? 'ring-red-500 focus:ring-red-600' : 'ring-slate-300 focus:ring-blue-600'
          } placeholder:text-slate-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6`}
          rows={6}
          value={data.circumstancesDescription}
          onChange={(e) => updateSection('accidentDetails', 'circumstancesDescription', e.target.value)}
        />
        {errors['accidentDetails.accidentCircumstances'] && (
          <p className="mt-1 text-sm text-red-600">{errors['accidentDetails.accidentCircumstances']}</p>
        )}
      </div>

      <div className="border-t pt-6">
        <SectionHeader 
          title="Pomoc medyczna" 
          description="Informacje o udzielonej pomocy medycznej"
        />
        
        <div className="mt-4">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              checked={data.medicalHelp?.provided || false}
              onChange={(e) => {
                const newMedicalHelp = {
                  ...data.medicalHelp,
                  provided: e.target.checked
                };
                updateSection('accidentDetails', 'medicalHelp', newMedicalHelp);
              }}
            />
            <span className="text-sm font-medium text-slate-700">
              Udzielono pomocy medycznej
            </span>
          </label>
        </div>

        {data.medicalHelp?.provided && (
          <div className="mt-4 space-y-4 pl-6 border-l-2 border-blue-200">
            <Input 
              label="Nazwa placówki medycznej" 
              value={data.medicalHelp?.facilityName || ''} 
              onChange={(e) => {
                const newMedicalHelp = {
                  ...data.medicalHelp,
                  facilityName: e.target.value
                };
                updateSection('accidentDetails', 'medicalHelp', newMedicalHelp);
              }}
            />
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Adres placówki
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                  label="Ulica" 
                  value={data.medicalHelp?.facilityAddress?.street || ''} 
                  onChange={(e) => {
                    const newMedicalHelp = {
                      ...data.medicalHelp,
                      facilityAddress: {
                        ...data.medicalHelp?.facilityAddress,
                        street: e.target.value
                      }
                    };
                    updateSection('accidentDetails', 'medicalHelp', newMedicalHelp);
                  }}
                />
                <Input 
                  label="Numer budynku" 
                  value={data.medicalHelp?.facilityAddress?.buildingNumber || ''} 
                  onChange={(e) => {
                    const newMedicalHelp = {
                      ...data.medicalHelp,
                      facilityAddress: {
                        ...data.medicalHelp?.facilityAddress,
                        buildingNumber: e.target.value
                      }
                    };
                    updateSection('accidentDetails', 'medicalHelp', newMedicalHelp);
                  }}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <Input 
                  label="Kod pocztowy" 
                  value={data.medicalHelp?.facilityAddress?.postalCode || ''} 
                  onChange={(e) => {
                    const newMedicalHelp = {
                      ...data.medicalHelp,
                      facilityAddress: {
                        ...data.medicalHelp?.facilityAddress,
                        postalCode: e.target.value
                      }
                    };
                    updateSection('accidentDetails', 'medicalHelp', newMedicalHelp);
                  }}
                />
                <Input 
                  label="Miasto" 
                  value={data.medicalHelp?.facilityAddress?.city || ''} 
                  onChange={(e) => {
                    const newMedicalHelp = {
                      ...data.medicalHelp,
                      facilityAddress: {
                        ...data.medicalHelp?.facilityAddress,
                        city: e.target.value
                      }
                    };
                    updateSection('accidentDetails', 'medicalHelp', newMedicalHelp);
                  }}
                />
                <Input 
                  label="Kraj" 
                  value={data.medicalHelp?.facilityAddress?.country || ''} 
                  onChange={(e) => {
                    const newMedicalHelp = {
                      ...data.medicalHelp,
                      facilityAddress: {
                        ...data.medicalHelp?.facilityAddress,
                        country: e.target.value
                      }
                    };
                    updateSection('accidentDetails', 'medicalHelp', newMedicalHelp);
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default AccidentDetailsForm;
