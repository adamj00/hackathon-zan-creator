import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input, SectionHeader, AddressForm } from '../ui';

const WitnessesForm = ({ witnesses, setFormData, onWitnessChange }) => {
  const addWitness = () => {
    const newWitness = { 
      id: null, // Will be assigned by backend
      firstName: '', 
      lastName: '', 
      address: {},
      phoneNumber: '',
      _isNew: true // Flag to track new witnesses
    };
    setFormData(prev => ({
      ...prev,
      witnesses: [...prev.witnesses, newWitness]
    }));
  };

  const removeWitness = (witness, index) => {
    // Mark for deletion (will be handled in App.jsx)
    if (onWitnessChange) {
      onWitnessChange('delete', witness, index);
    }
  };

  const updateWitness = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      witnesses: prev.witnesses.map((w, i) => 
        i === index ? { ...w, [field]: value, _isModified: true } : w
      )
    }));
  };

  const updateWitnessAddress = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      witnesses: prev.witnesses.map((w, i) => 
        i === index ? { 
          ...w, 
          address: { ...w.address, [field]: value },
          _isModified: true 
        } : w
      )
    }));
  };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Świadkowie" 
        description="Osoby, które widziały wypadek." 
      />
      
      {witnesses.map((witness, index) => (
        <div 
          key={witness.id || `new-${index}`} 
          className="bg-slate-50 border border-slate-200 rounded-lg p-4 relative mb-4"
        >
          <button 
            onClick={() => removeWitness(witness, index)}
            className="absolute top-4 right-4 text-red-500 hover:text-red-700"
            type="button"
          >
            <Trash2 size={20} />
          </button>
          <h4 className="font-medium text-slate-900 mb-4">
            Świadek #{index + 1}
            {witness._isNew && <span className="ml-2 text-xs text-blue-600">(nowy)</span>}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input 
              label="Imię" 
              value={witness.firstName || ''} 
              onChange={(e) => updateWitness(index, 'firstName', e.target.value)} 
            />
            <Input 
              label="Nazwisko" 
              value={witness.lastName || ''} 
              onChange={(e) => updateWitness(index, 'lastName', e.target.value)} 
            />
          </div>
          <div className="mb-4">
            <Input 
              label="Telefon" 
              value={witness.phoneNumber || ''} 
              onChange={(e) => updateWitness(index, 'phoneNumber', e.target.value)} 
            />
          </div>
          <AddressForm 
            title="Adres Świadka" 
            data={witness.address || {}}
            onChange={(field, val) => updateWitnessAddress(index, field, val)}
          />
        </div>
      ))}

      <button 
        onClick={addWitness}
        type="button"
        className="flex items-center justify-center w-full py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
      >
        <Plus size={20} className="mr-2" /> Dodaj świadka
      </button>
    </div>
  );
};

export default WitnessesForm;
