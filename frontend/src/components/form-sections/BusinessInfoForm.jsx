import React from 'react';
import { Input, SectionHeader, AddressForm } from '../ui';

const BusinessInfoForm = ({ data, updateSection, updateNested, errors = {} }) => {
  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Dane Płatnika Składek" 
        description="Miejsce prowadzenia działalności gospodarczej." 
      />
      <Input 
        label="Nazwa firmy / Imię i Nazwisko" 
        value={data.businessName} 
        onChange={(e) => updateSection('businessInfo', 'businessName', e.target.value)}
        error={errors['businessInfo.businessName']}
        required
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
          label="NIP" 
          value={data.nip} 
          onChange={(e) => updateSection('businessInfo', 'nip', e.target.value)}
          error={errors['businessInfo.nip']}
          required
        />
        <Input 
          label="REGON" 
          value={data.regon} 
          onChange={(e) => updateSection('businessInfo', 'regon', e.target.value)}
          error={errors['businessInfo.regon']}
          required
        />
        <Input 
          label="Telefon firmowy" 
          value={data.businessPhoneNumber} 
          onChange={(e) => updateSection('businessInfo', 'businessPhoneNumber', e.target.value)} 
        />
      </div>
      <AddressForm 
        title="Adres Prowadzenia Działalności"
        data={data.businessAddress} 
        onChange={(field, val) => updateNested('businessInfo', 'businessAddress', field, val)}
        errors={{
          street: errors['businessInfo.businessAddress.street'],
          buildingNumber: errors['businessInfo.businessAddress.buildingNumber'],
          city: errors['businessInfo.businessAddress.city'],
          postalCode: errors['businessInfo.businessAddress.postalCode']
        }}
      />
    </div>
  );
};

export default BusinessInfoForm;
