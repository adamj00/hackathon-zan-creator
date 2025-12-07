import React from 'react';
import Input from './Input';

const AddressForm = ({ prefix, data, onChange, title = "Adres", errors = {} }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value); 
  };

  return (
    <div className="bg-slate-50 p-4 rounded-lg mb-4 border border-slate-200">
      <h4 className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">{title}</h4>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="md:col-span-4">
          <Input label="Ulica" name="street" value={data.street} onChange={handleChange} error={errors.street} required />
        </div>
        <div className="md:col-span-1">
          <Input label="Nr domu" name="buildingNumber" value={data.buildingNumber} onChange={handleChange} error={errors.buildingNumber} required />
        </div>
        <div className="md:col-span-1">
          <Input label="Nr lokalu" name="apartmentNumber" value={data.apartmentNumber} onChange={handleChange} error={errors.apartmentNumber} />
        </div>
        <div className="md:col-span-2">
          <Input label="Kod pocztowy" name="postalCode" value={data.postalCode} onChange={handleChange} error={errors.postalCode} required />
        </div>
        <div className="md:col-span-2">
          <Input label="Miejscowość" name="city" value={data.city} onChange={handleChange} error={errors.city} required />
        </div>
        <div className="md:col-span-2">
          <Input label="Kraj" name="country" value={data.country} onChange={handleChange} placeholder="Polska" error={errors.country} required />
        </div>
      </div>
    </div>
  );
};

export default AddressForm;
