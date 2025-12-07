import React from 'react';
import Input from '../ui/Input';
import Checkbox from '../ui/Checkbox';
import SectionHeader from '../ui/SectionHeader';

const WorkAndCourseForm = ({ formData, onChange, errors = {} }) => {
  const handleChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  const handleMachineChange = (field, value) => {
    onChange({
      ...formData,
      machine: { ...formData.machine, [field]: value }
    });
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Praca i przebieg zdarzenia"
        description="Opisz czynności wykonywane przed wypadkiem oraz szczegółowy przebieg zdarzenia"
      />

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Czynności wykonywane przed wypadkiem *
        </label>
        <textarea
          value={formData.activitiesBeforeAccident || ''}
          onChange={(e) => handleChange('activitiesBeforeAccident', e.target.value)}
          rows={4}
          className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
          placeholder="Opisz co robiłeś/aś bezpośrednio przed wypadkiem (min. 10 znaków)"
        />
        {errors.activitiesBeforeAccident && (
          <p className="mt-1 text-sm text-red-600">{errors.activitiesBeforeAccident}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Sekwencja zdarzeń / Przebieg wypadku *
        </label>
        <textarea
          value={formData.sequenceOfEvents || ''}
          onChange={(e) => handleChange('sequenceOfEvents', e.target.value)}
          rows={5}
          className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
          placeholder="Opisz krok po kroku jak doszło do wypadku (min. 10 znaków)"
        />
        {errors.sequenceOfEvents && (
          <p className="mt-1 text-sm text-red-600">{errors.sequenceOfEvents}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Opis okoliczności wypadku *
        </label>
        <textarea
          value={formData.circumstancesDescription || ''}
          onChange={(e) => handleChange('circumstancesDescription', e.target.value)}
          rows={4}
          className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
          placeholder="Opisz warunki i okoliczności, w jakich doszło do wypadku (min. 10 znaków)"
        />
        {errors.circumstancesDescription && (
          <p className="mt-1 text-sm text-red-600">{errors.circumstancesDescription}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Przyczyny wypadku *
        </label>
        <textarea
          value={formData.causeDescription || ''}
          onChange={(e) => handleChange('causeDescription', e.target.value)}
          rows={3}
          className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
          placeholder="Opisz co było przyczyną wypadku (min. 10 znaków)"
        />
        {errors.causeDescription && (
          <p className="mt-1 text-sm text-red-600">{errors.causeDescription}</p>
        )}
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Maszyny i narzędzia</h3>
        
        <div className="mb-4">
          <Checkbox
            label="Czy podczas wypadku korzystałeś/aś z maszyny lub narzędzia?"
            checked={formData.usedMachine || false}
            onChange={(checked) => handleChange('usedMachine', checked)}
          />
        </div>

        {formData.usedMachine && (
          <div className="ml-7 space-y-4 border-l-2 border-blue-200 pl-4">
            <Input
              label="Nazwa maszyny"
              value={formData.machine?.name || ''}
              onChange={(e) => handleMachineChange('name', e.target.value)}
              required
            />
            {errors['machine.name'] && (
              <p className="mt-1 text-sm text-red-600">{errors['machine.name']}</p>
            )}

            <Input
              label="Typ/model maszyny"
              value={formData.machine?.type || ''}
              onChange={(e) => handleMachineChange('type', e.target.value)}
              required
            />
            {errors['machine.type'] && (
              <p className="mt-1 text-sm text-red-600">{errors['machine.type']}</p>
            )}

            <Input
              label="Data produkcji"
              type="date"
              value={formData.machine?.productionDate || ''}
              onChange={(e) => handleMachineChange('productionDate', e.target.value)}
            />

            <Checkbox
              label="Czy maszyna działała prawidłowo?"
              checked={formData.machine?.workingProperly || false}
              onChange={(checked) => handleMachineChange('workingProperly', checked)}
            />

            <Checkbox
              label="Czy maszyna była używana zgodnie z instrukcją?"
              checked={formData.machine?.usedAccordingToManual || false}
              onChange={(checked) => handleMachineChange('usedAccordingToManual', checked)}
            />

            <Checkbox
              label="Czy maszyna posiada certyfikat?"
              checked={formData.machine?.hasCertificate || false}
              onChange={(checked) => handleMachineChange('hasCertificate', checked)}
            />

            <Checkbox
              label="Czy maszyna jest zarejestrowana jako środek trwały?"
              checked={formData.machine?.registeredAsFixedAsset || false}
              onChange={(checked) => handleMachineChange('registeredAsFixedAsset', checked)}
            />

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Opis użytkowania maszyny
              </label>
              <textarea
                value={formData.machine?.usageDescription || ''}
                onChange={(e) => handleMachineChange('usageDescription', e.target.value)}
                rows={3}
                className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="Opisz jak używałeś/aś maszyny"
              />
            </div>
          </div>
        )}
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Środki ochrony indywidualnej</h3>
        
        <div className="mb-4">
          <Checkbox
            label="Czy stosowałeś/aś środki ochrony indywidualnej?"
            checked={formData.usedProtectiveMeasures || false}
            onChange={(checked) => handleChange('usedProtectiveMeasures', checked)}
          />
        </div>

        {formData.usedProtectiveMeasures && (
          <div className="ml-7 space-y-4 border-l-2 border-blue-200 pl-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Jakie środki ochrony? *
              </label>
              <textarea
                value={formData.protectiveMeasures || ''}
                onChange={(e) => handleChange('protectiveMeasures', e.target.value)}
                rows={2}
                className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="Wymień stosowane środki ochrony (np. kask, rękawice, okulary)"
              />
              {errors.protectiveMeasures && (
                <p className="mt-1 text-sm text-red-600">{errors.protectiveMeasures}</p>
              )}
            </div>

            <Checkbox
              label="Czy środki ochrony działały prawidłowo?"
              checked={formData.protectiveMeasuresFunctional || false}
              onChange={(checked) => handleChange('protectiveMeasuresFunctional', checked)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkAndCourseForm;
