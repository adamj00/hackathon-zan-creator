import React from 'react';
import { Input, Select, SectionHeader, AddressForm, Checkbox } from '../ui';

const InjuredPersonForm = ({ data, updateSection, updateNested, errors = {} }) => {
  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Dane Osoby Poszkodowanej" 
        description="Wprowadź dane osoby, która uległa wypadkowi." 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          label="PESEL" 
          value={data.pesel} 
          onChange={(e) => updateSection('injuredPerson', 'pesel', e.target.value)}
          error={errors['injuredPerson.pesel']}
          required
        />
        <Input 
          label="Data urodzenia" 
          type="date" 
          value={data.dateOfBirth} 
          onChange={(e) => updateSection('injuredPerson', 'dateOfBirth', e.target.value)}
          error={errors['injuredPerson.dateOfBirth']}
          required
        />
        <Input 
          label="Imię" 
          value={data.firstName} 
          onChange={(e) => updateSection('injuredPerson', 'firstName', e.target.value)}
          error={errors['injuredPerson.firstName']}
          required
        />
        <Input 
          label="Nazwisko" 
          value={data.lastName} 
          onChange={(e) => updateSection('injuredPerson', 'lastName', e.target.value)}
          error={errors['injuredPerson.lastName']}
          required
        />
        <Input 
          label="Miejsce urodzenia" 
          value={data.placeOfBirth} 
          onChange={(e) => updateSection('injuredPerson', 'placeOfBirth', e.target.value)}
          error={errors['injuredPerson.placeOfBirth']}
          required
        />
        <Input 
          label="Telefon" 
          value={data.phoneNumber} 
          onChange={(e) => updateSection('injuredPerson', 'phoneNumber', e.target.value)}
          error={errors['injuredPerson.phoneNumber']}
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
            value={data.identityDocument.type}
            onChange={(e) => updateNested('injuredPerson', 'identityDocument', 'type', e.target.value)}
            error={errors['injuredPerson.identityDocument.type']}
            required
          />
        </div>
        <Input 
          label="Seria" 
          value={data.identityDocument.series} 
          onChange={(e) => updateNested('injuredPerson', 'identityDocument', 'series', e.target.value)}
          error={errors['injuredPerson.identityDocument.series']}
        />
        <Input 
          label="Numer" 
          value={data.identityDocument.number} 
          onChange={(e) => updateNested('injuredPerson', 'identityDocument', 'number', e.target.value)}
          error={errors['injuredPerson.identityDocument.number']}
          required
        />
      </div>

      <AddressForm 
        title="Adres Zamieszkania"
        data={data.residenceAddress} 
        onChange={(field, val) => updateNested('injuredPerson', 'residenceAddress', field, val)}
        errors={{
          street: errors['injuredPerson.address.street'],
          buildingNumber: errors['injuredPerson.address.buildingNumber'],
          city: errors['injuredPerson.address.city'],
          postalCode: errors['injuredPerson.address.postalCode'],
          country: errors['injuredPerson.address.country']
        }}
      />

      <div className="space-y-4">
        <Checkbox
          label="Ostatni adres w Polsce jest taki sam jak adres zamieszkania"
          checked={data.lastPolishAddressSameAsResidenceAddress}
          onChange={(checked) => updateSection('injuredPerson', 'lastPolishAddressSameAsResidenceAddress', checked)}
        />
        
        {!data.lastPolishAddressSameAsResidenceAddress && (
          <AddressForm 
            title="Ostatni Adres w Polsce"
            data={data.lastPolishAddress} 
            onChange={(field, val) => updateNested('injuredPerson', 'lastPolishAddress', field, val)} 
          />
        )}
      </div>

      <div className="space-y-4">
        <Checkbox
          label="Adres korespondencyjny jest taki sam jak adres zamieszkania"
          checked={data.correspondenceAddressSameAsResidenceAddress}
          onChange={(checked) => updateSection('injuredPerson', 'correspondenceAddressSameAsResidenceAddress', checked)}
        />
        
        {!data.correspondenceAddressSameAsResidenceAddress && (
          <div className="space-y-4">
            <Select 
              label="Rodzaj adresu korespondencyjnego" 
              options={[
                {value: 'STANDARD', label: 'Standardowy'}, 
                {value: 'POSTE_RESTANTE', label: 'Poste Restante'},
                {value: 'PO_BOX', label: 'Skrytka pocztowa'}
              ]}
              value={(data.correspondenceAddress && data.correspondenceAddress.type) || 'STANDARD'}
              onChange={(e) => updateNested('injuredPerson', 'correspondenceAddress', 'type', e.target.value)}
            />
            
            {(!data.correspondenceAddress || data.correspondenceAddress.type === 'STANDARD') && (
              <AddressForm 
                title="Adres Korespondencyjny"
                data={(data.correspondenceAddress && data.correspondenceAddress.standardAddress) || {}} 
                onChange={(field, val) => {
                  const updated = { ...(data.correspondenceAddress || { type: 'STANDARD' }) };
                  updated.standardAddress = { ...(updated.standardAddress || {}), [field]: val };
                  updateSection('injuredPerson', 'correspondenceAddress', updated);
                }} 
              />
            )}
            
            {data.correspondenceAddress && data.correspondenceAddress.type === 'POSTE_RESTANTE' && (
              <Input 
                label="Nazwa urzędu pocztowego" 
                value={(data.correspondenceAddress && data.correspondenceAddress.posteRestanteOfficeName) || ''} 
                onChange={(e) => updateNested('injuredPerson', 'correspondenceAddress', 'posteRestanteOfficeName', e.target.value)} 
              />
            )}
            
            {data.correspondenceAddress && data.correspondenceAddress.type === 'PO_BOX' && (
              <Input 
                label="Numer skrytki pocztowej" 
                value={(data.correspondenceAddress && data.correspondenceAddress.poBoxNumber) || ''} 
                onChange={(e) => updateNested('injuredPerson', 'correspondenceAddress', 'poBoxNumber', e.target.value)} 
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default InjuredPersonForm;
