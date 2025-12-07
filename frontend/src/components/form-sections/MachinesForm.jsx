import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input, SectionHeader } from '../ui';

const MachinesForm = ({ machines, setFormData }) => {
  const addMachine = () => {
    setFormData(prev => ({
      ...prev,
      machines: [...prev.machines, { 
        id: Date.now(),
        name: '', 
        type: '', 
        workingProperly: true, 
        hasCertificate: true 
      }]
    }));
  };

  const removeMachine = (id) => {
    setFormData(prev => ({
      ...prev,
      machines: prev.machines.filter(m => m.id !== id)
    }));
  };

  const updateMachine = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      machines: prev.machines.map(m => m.id === id ? { ...m, [field]: value} : m)
    }));
  };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Maszyny i Urządzenia" 
        description="Czy wypadek powstał podczas obsługi maszyn?" 
      />
      
      {machines.map((machine, index) => (
        <div 
          key={machine.id} 
          className="bg-slate-50 border border-slate-200 rounded-lg p-4 relative mb-4"
        >
          <button 
            onClick={() => removeMachine(machine.id)}
            className="absolute top-4 right-4 text-red-500 hover:text-red-700"
          >
            <Trash2 size={20} />
          </button>
          <h4 className="font-medium text-slate-900 mb-4">Maszyna #{index + 1}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input 
              label="Nazwa maszyny" 
              value={machine.name} 
              onChange={(e) => updateMachine(machine.id, 'name', e.target.value)} 
            />
            <Input 
              label="Typ/Model" 
              value={machine.type} 
              onChange={(e) => updateMachine(machine.id, 'type', e.target.value)} 
            />
          </div>
          <div className="flex flex-col space-y-2 mt-2">
            <label className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                checked={machine.workingProperly} 
                onChange={(e) => updateMachine(machine.id, 'workingProperly', e.target.checked)} 
                className="rounded text-blue-600" 
              />
              <span className="text-sm text-slate-700">Maszyna była sprawna</span>
            </label>
            <label className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                checked={machine.hasCertificate} 
                onChange={(e) => updateMachine(machine.id, 'hasCertificate', e.target.checked)} 
                className="rounded text-blue-600" 
              />
              <span className="text-sm text-slate-700">Posiada atest / deklarację zgodności</span>
            </label>
          </div>
        </div>
      ))}

      <button 
        onClick={addMachine}
        className="flex items-center justify-center w-full py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
      >
        <Plus size={20} className="mr-2" /> Dodaj maszynę
      </button>
    </div>
  );
};

export default MachinesForm;
