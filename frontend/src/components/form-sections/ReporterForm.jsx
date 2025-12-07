import React from 'react';
import { Input, Select, SectionHeader, AddressForm, Checkbox } from '../ui';

const ReporterForm = ({ data, updateSection, updateNested, errors = {} }) => {
  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Dane Zgłaszającego" 
        description="Kto wypełnia ten formularz?" 
      />
      
      <div className="flex items-center mb-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
        <input 
          id="isInjured"
          type="checkbox" 
          checked={data.isInjuredPerson}
          onChange={(e) => updateSection('reporter', 'isInjuredPerson', e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
        />
        <label htmlFor="isInjured" className="ml-3 text-sm font-medium text-blue-900">
          Zgłaszającym jest osoba poszkodowana (kopiuj dane)
        </label>
      </div>

      {!data.isInjuredPerson && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input 
              label="PESEL" 
              value={data.pesel} 
              onChange={(e) => updateSection('reporter', 'pesel', e.target.value)}
              error={errors['reporter.pesel']}
              required
            />
            <Input 
              label="Data urodzenia" 
              type="date" 
              value={data.dateOfBirth} 
              onChange={(e) => updateSection('reporter', 'dateOfBirth', e.target.value)} 
            />
            <Input 
              label="Imię" 
              value={data.firstName} 
              onChange={(e) => updateSection('reporter', 'firstName', e.target.value)}
              error={errors['reporter.firstName']}
              required
            />
            <Input 
              label="Nazwisko" 
              value={data.lastName} 
              onChange={(e) => updateSection('reporter', 'lastName', e.target.value)}
              error={errors['reporter.lastName']}
              required
            />
            <Input 
              label="Telefon" 
              value={data.phoneNumber} 
              onChange={(e) => updateSection('reporter', 'phoneNumber', e.target.value)}
              error={errors['reporter.phoneNumber']}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-md border border-slate-200">
            <div className="md:col-span-1">
              <Select 
                label="Rodzaj dokumentu" 
                options={[
                  {value: 'ID_CARD', label: 'Dowód Osobisty'}, 
                  {value: 'PASSPORT', label: 'Paszport'}
                ]}
                value={data.identityDocument?.type || 'ID_CARD'}
                onChange={(e) => updateNested('reporter', 'identityDocument', 'type', e.target.value)}
              />
            </div>
            <Input 
              label="Seria" 
              value={data.identityDocument?.series || ''} 
              onChange={(e) => updateNested('reporter', 'identityDocument', 'series', e.target.value)} 
            />
            <Input 
              label="Numer" 
              value={data.identityDocument?.number || ''} 
              onChange={(e) => updateNested('reporter', 'identityDocument', 'number', e.target.value)} 
            />
          </div>
          <AddressForm 
            title="Adres Zamieszkania Zgłaszającego"
            data={data.residenceAddress} 
            onChange={(field, val) => updateNested('reporter', 'residenceAddress', field, val)} 
          />

          <AddressForm 
            title="Ostatni Adres w Polsce"
            data={data.lastPolishAddress} 
            onChange={(field, val) => updateNested('reporter', 'lastPolishAddress', field, val)} 
          />

          <div className="space-y-4">
            <Select 
              label="Rodzaj adresu korespondencyjnego" 
              options={[
                {value: 'STANDARD', label: 'Standardowy'}, 
                {value: 'POSTE_RESTANTE', label: 'Poste Restante'},
                {value: 'PO_BOX', label: 'Skrytka pocztowa'}
              ]}
              value={(data.correspondenceAddress && data.correspondenceAddress.type) || 'STANDARD'}
              onChange={(e) => updateNested('reporter', 'correspondenceAddress', 'type', e.target.value)}
            />
            
            {(!data.correspondenceAddress || data.correspondenceAddress.type === 'STANDARD') && (
              <AddressForm 
                title="Adres Korespondencyjny"
                data={(data.correspondenceAddress && data.correspondenceAddress.standardAddress) || {}} 
                onChange={(field, val) => {
                  const updated = { ...(data.correspondenceAddress || { type: 'STANDARD' }) };
                  updated.standardAddress = { ...(updated.standardAddress || {}), [field]: val };
                  updateSection('reporter', 'correspondenceAddress', updated);
                }} 
              />
            )}
            
            {data.correspondenceAddress && data.correspondenceAddress.type === 'POSTE_RESTANTE' && (
              <Input 
                label="Nazwa urzędu pocztowego" 
                value={(data.correspondenceAddress && data.correspondenceAddress.posteRestanteOfficeName) || ''} 
                onChange={(e) => updateNested('reporter', 'correspondenceAddress', 'posteRestanteOfficeName', e.target.value)} 
              />
            )}
            
            {data.correspondenceAddress && data.correspondenceAddress.type === 'PO_BOX' && (
              <Input 
                label="Numer skrytki pocztowej" 
                value={(data.correspondenceAddress && data.correspondenceAddress.poBoxNumber) || ''} 
                onChange={(e) => updateNested('reporter', 'correspondenceAddress', 'poBoxNumber', e.target.value)} 
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ReporterForm;
