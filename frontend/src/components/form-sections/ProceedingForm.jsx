import React from 'react';
import { Input, Select, SectionHeader } from '../ui';

const ProceedingForm = ({ proceeding, updateNested }) => {
  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Postępowanie" 
        description="Informacje o prowadzonym postępowaniu w sprawie wypadku" 
      />
      
      <div className="mt-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            checked={proceeding.initiated || false}
            onChange={(e) => updateNested('proceeding', null, 'initiated', e.target.checked)}
          />
          <span className="text-sm font-medium text-slate-700">
            Wszczęto postępowanie
          </span>
        </label>
      </div>

      {proceeding.initiated && (
        <div className="space-y-4 pl-6 border-l-2 border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Rodzaj organu"
              value={proceeding.authorityType}
              onChange={(e) => updateNested('proceeding', null, 'authorityType', e.target.value)}
            >
              <option value="POLICE">Policja</option>
              <option value="PROSECUTOR">Prokuratura</option>
              <option value="LABOUR_INSPECTION">Inspekcja Pracy</option>
              <option value="OTHER">Inny</option>
            </Select>

            <Select
              label="Status postępowania"
              value={proceeding.status}
              onChange={(e) => updateNested('proceeding', null, 'status', e.target.value)}
            >
              <option value="IN_PROGRESS">W toku</option>
              <option value="CLOSED">Zamknięte</option>
              <option value="DISCONTINUED">Umorzone</option>
              <option value="UNKNOWN">Nieznany</option>
            </Select>
          </div>

          <Input 
            label="Nazwa organu" 
            value={proceeding.authorityName} 
            onChange={(e) => updateNested('proceeding', null, 'authorityName', e.target.value)} 
            placeholder="np. Komenda Wojewódzka Policji w Warszawie"
          />

          <Input 
            label="Numer sprawy" 
            value={proceeding.caseNumber} 
            onChange={(e) => updateNested('proceeding', null, 'caseNumber', e.target.value)} 
            placeholder="np. Ds. 123/2025"
          />

          <div className="border-t pt-4">
            <h4 className="font-medium text-slate-900 mb-4">Adres organu</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input 
                label="Ulica" 
                value={proceeding.authorityAddress?.street || ''} 
                onChange={(e) => updateNested('proceeding', 'authorityAddress', 'street', e.target.value)} 
              />
              <Input 
                label="Numer budynku" 
                value={proceeding.authorityAddress?.buildingNumber || ''} 
                onChange={(e) => updateNested('proceeding', 'authorityAddress', 'buildingNumber', e.target.value)} 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <Input 
                label="Kod pocztowy" 
                value={proceeding.authorityAddress?.postalCode || ''} 
                onChange={(e) => updateNested('proceeding', 'authorityAddress', 'postalCode', e.target.value)} 
              />
              <Input 
                label="Miasto" 
                value={proceeding.authorityAddress?.city || ''} 
                onChange={(e) => updateNested('proceeding', 'authorityAddress', 'city', e.target.value)} 
              />
              <Input 
                label="Kraj" 
                value={proceeding.authorityAddress?.country || ''} 
                onChange={(e) => updateNested('proceeding', 'authorityAddress', 'country', e.target.value)} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProceedingForm;
