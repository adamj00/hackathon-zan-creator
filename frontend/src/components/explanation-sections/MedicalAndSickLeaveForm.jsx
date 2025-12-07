import React from 'react';
import Input from '../ui/Input';
import Checkbox from '../ui/Checkbox';
import SectionHeader from '../ui/SectionHeader';

const MedicalAndSickLeaveForm = ({ formData, onChange, errors = {} }) => {
  const handleChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Leczenie i zwolnienie lekarskie"
        description="Informacje o udzielonej pomocy medycznej, hospitalizacji oraz zwolnieniu lekarskim"
      />

      <div>
        <h3 className="text-lg font-medium text-slate-900 mb-4">Pomoc medyczna</h3>
        
        <div className="mb-4">
          <Checkbox
            label="Czy została udzielona pomoc medyczna?"
            checked={formData.medicalHelpProvided || false}
            onChange={(checked) => handleChange('medicalHelpProvided', checked)}
          />
        </div>

        {formData.medicalHelpProvided && (
          <div className="ml-7 space-y-4 border-l-2 border-blue-200 pl-4">
            <Input
              label="Nazwa placówki medycznej"
              value={formData.facilityName || ''}
              onChange={(e) => handleChange('facilityName', e.target.value)}
              placeholder="np. Szpital Uniwersytecki w Krakowie"
              required
            />
            {errors.facilityName && (
              <p className="mt-1 text-sm text-red-600">{errors.facilityName}</p>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Adres placówki
              </label>
              <textarea
                value={formData.facilityAddress || ''}
                onChange={(e) => handleChange('facilityAddress', e.target.value)}
                rows={2}
                className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="Pełny adres placówki medycznej"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Okres hospitalizacji
              </label>
              <input
                type="text"
                value={formData.hospitalizationPeriod || ''}
                onChange={(e) => handleChange('hospitalizationPeriod', e.target.value)}
                className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="np. od 15.01.2024 do 20.01.2024"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Miejsce hospitalizacji
              </label>
              <input
                type="text"
                value={formData.hospitalizationPlace || ''}
                onChange={(e) => handleChange('hospitalizationPlace', e.target.value)}
                className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="np. Oddział Chirurgii Urazowej"
              />
            </div>
          </div>
        )}
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Rozpoznany uraz i niezdolność do pracy</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Rozpoznany uraz (według dokumentacji medycznej)
            </label>
            <textarea
              value={formData.diagnosedInjury || ''}
              onChange={(e) => handleChange('diagnosedInjury', e.target.value)}
              rows={3}
              className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
              placeholder="Opisz rozpoznanie lekarskie, np. złamanie ręki, stłuczenie, oparzenie"
            />
            {errors.diagnosedInjury && (
              <p className="mt-1 text-sm text-red-600">{errors.diagnosedInjury}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Okres niezdolności do pracy
            </label>
            <input
              type="text"
              value={formData.incapacityPeriod || ''}
              onChange={(e) => handleChange('incapacityPeriod', e.target.value)}
              className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
              placeholder="np. 14 dni, od 15.01.2024 do 29.01.2024"
            />
          </div>
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Zwolnienie lekarskie (L4)</h3>
        
        <div>
          <Checkbox
            label="Czy w dniu wypadku byłeś/aś na zwolnieniu lekarskim (L4)?"
            checked={formData.wasOnSickLeaveThatDay || false}
            onChange={(checked) => handleChange('wasOnSickLeaveThatDay', checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default MedicalAndSickLeaveForm;
