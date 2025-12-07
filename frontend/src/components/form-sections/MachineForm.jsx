import React from 'react';
import { Input, SectionHeader } from '../ui';

const MachineForm = ({ machine, updateSection, updateNested, errors = {} }) => {
  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Maszyna/Urządzenie" 
        description="Czy wypadek powstał podczas obsługi maszyny?" 
      />
      
      <div className="flex items-center mb-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
        <input 
          id="machineInvolved"
          type="checkbox" 
          checked={machine.machineInvolved}
          onChange={(e) => updateSection('accidentDetails', 'machineInvolved', e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
        />
        <label htmlFor="machineInvolved" className="ml-3 text-sm font-medium text-blue-900">
          Wypadek wiązał się z użyciem maszyny/urządzenia
        </label>
      </div>

      {machine.machineInvolved && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-4">
          <h4 className="font-medium text-slate-900 mb-4">Dane maszyny</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input 
              label="Nazwa maszyny" 
              value={machine.name} 
              onChange={(e) => updateNested('machine', null, 'name', e.target.value)}
              error={errors['machine.name']}
              required
            />
            <Input 
              label="Typ/Model" 
              value={machine.type} 
              onChange={(e) => updateNested('machine', null, 'type', e.target.value)}
              error={errors['machine.type']}
              required
            />
          </div>
          
          <Input 
            label="Data produkcji" 
            type="date"
            value={machine.productionDate} 
            onChange={(e) => updateNested('machine', null, 'productionDate', e.target.value)} 
          />
          
          <div className="flex flex-col space-y-2">
            <label className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                checked={machine.workingProperly} 
                onChange={(e) => updateNested('machine', null, 'workingProperly', e.target.checked)} 
                className="rounded text-blue-600" 
              />
              <span className="text-sm text-slate-700">Maszyna była sprawna</span>
            </label>
            <label className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                checked={machine.usedAccordingToManual} 
                onChange={(e) => updateNested('machine', null, 'usedAccordingToManual', e.target.checked)} 
                className="rounded text-blue-600" 
              />
              <span className="text-sm text-slate-700">Użyta zgodnie z instrukcją obsługi</span>
            </label>
            <label className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                checked={machine.hasCertificate} 
                onChange={(e) => updateNested('machine', null, 'hasCertificate', e.target.checked)} 
                className="rounded text-blue-600" 
              />
              <span className="text-sm text-slate-700">Posiada atest / deklarację zgodności</span>
            </label>
            <label className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                checked={machine.registeredAsFixedAsset} 
                onChange={(e) => updateNested('machine', null, 'registeredAsFixedAsset', e.target.checked)} 
                className="rounded text-blue-600" 
              />
              <span className="text-sm text-slate-700">Zarejestrowana jako środek trwały</span>
            </label>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Opis użycia maszyny
            </label>
            <textarea 
              className="block w-full rounded-md border-0 py-1.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
              rows={3}
              value={machine.usageDescription}
              onChange={(e) => updateNested('machine', null, 'usageDescription', e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MachineForm;
