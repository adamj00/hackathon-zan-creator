import React from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Checkbox from '../ui/Checkbox';
import SectionHeader from '../ui/SectionHeader';
import AddressForm from '../ui/AddressForm';

const StateAndAuthoritiesForm = ({ formData, onChange, errors = {} }) => {
  const handleChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  const handleProceedingChange = (index, field, value) => {
    const proceedings = [...(formData.authorityProceedings || [])];
    proceedings[index] = { ...proceedings[index], [field]: value };
    handleChange('authorityProceedings', proceedings);
  };

  const handleProceedingAddressChange = (index, addressData) => {
    handleProceedingChange(index, 'authorityAddress', addressData);
  };

  const addProceeding = () => {
    const newProceeding = {
      authorityType: 'POLICE',
      authorityName: '',
      authorityAddress: {},
      caseNumber: '',
      status: 'IN_PROGRESS'
    };
    handleChange('authorityProceedings', [...(formData.authorityProceedings || []), newProceeding]);
  };

  const removeProceeding = (index) => {
    const proceedings = [...(formData.authorityProceedings || [])];
    proceedings.splice(index, 1);
    handleChange('authorityProceedings', proceedings);
  };

  const authorityTypeOptions = [
    { value: 'POLICE', label: 'Policja' },
    { value: 'PROSECUTOR', label: 'Prokuratura' },
    { value: 'LABOUR_INSPECTION', label: 'Państwowa Inspekcja Pracy' },
    { value: 'OTHER', label: 'Inny organ' }
  ];

  const statusOptions = [
    { value: 'IN_PROGRESS', label: 'W toku' },
    { value: 'CLOSED', label: 'Zamknięte' },
    { value: 'DISCONTINUED', label: 'Umorzone' },
    { value: 'UNKNOWN', label: 'Nieznany' }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Stan poszkodowanego i organy"
        description="Informacje o stanie trzeźwości oraz postępowaniach prowadzonych przez organy państwowe"
      />

      <div>
        <h3 className="text-lg font-medium text-slate-900 mb-4">Stan w chwili wypadku</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Czy byłeś/aś pod wpływem alkoholu?"
            checked={formData.wasIntoxicated || false}
            onChange={(checked) => handleChange('wasIntoxicated', checked)}
          />

          <Checkbox
            label="Czy byłeś/aś pod wpływem środków odurzających lub substancji psychotropowych?"
            checked={formData.wasUnderInfluence || false}
            onChange={(checked) => handleChange('wasUnderInfluence', checked)}
          />

          <Checkbox
            label="Czy zostałeś/aś poddany/a badaniu na zawartość alkoholu/środków odurzających?"
            checked={formData.wasTested || false}
            onChange={(checked) => handleChange('wasTested', checked)}
          />

          {formData.wasTested && (
            <div className="ml-7 border-l-2 border-blue-200 pl-4">
              <Input
                label="Kto przeprowadził badanie?"
                value={formData.whoTested || ''}
                onChange={(e) => handleChange('whoTested', e.target.value)}
                placeholder="np. Policja, lekarz zakładowy"
                required
              />
              {errors.whoTested && (
                <p className="mt-1 text-sm text-red-600">{errors.whoTested}</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Postępowania organów państwowych</h3>
        
        <div className="mb-4">
          <Checkbox
            label="Czy w sprawie wypadku prowadzone jest postępowanie przez organy państwowe?"
            checked={formData.authoritiesInvolved || false}
            onChange={(checked) => handleChange('authoritiesInvolved', checked)}
            description="np. Policja, Prokuratura, PIP"
          />
        </div>

        {formData.authoritiesInvolved && (
          <div className="ml-7 space-y-6 border-l-2 border-blue-200 pl-4">
            {(formData.authorityProceedings || []).map((proceeding, index) => (
              <div key={index} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium text-slate-900">Postępowanie #{index + 1}</h4>
                  <button
                    type="button"
                    onClick={() => removeProceeding(index)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Usuń
                  </button>
                </div>

                <div className="space-y-4">
                  <Select
                    label="Rodzaj organu"
                    value={proceeding.authorityType || 'POLICE'}
                    onChange={(e) => handleProceedingChange(index, 'authorityType', e.target.value)}
                    options={authorityTypeOptions}
                    required
                  />

                  <Input
                    label="Nazwa organu"
                    value={proceeding.authorityName || ''}
                    onChange={(e) => handleProceedingChange(index, 'authorityName', e.target.value)}
                    placeholder="np. Komenda Powiatowa Policji w Warszawie"
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Adres organu
                    </label>
                    <AddressForm
                      data={proceeding.authorityAddress || {}}
                      onChange={(field, value) => {
                        const newAddress = { ...proceeding.authorityAddress, [field]: value };
                        handleProceedingAddressChange(index, newAddress);
                      }}
                      title="Adres organu"
                    />
                  </div>

                  <Input
                    label="Numer sprawy"
                    value={proceeding.caseNumber || ''}
                    onChange={(e) => handleProceedingChange(index, 'caseNumber', e.target.value)}
                    placeholder="np. DS. 123/2023"
                  />

                  <Select
                    label="Status postępowania"
                    value={proceeding.status || 'IN_PROGRESS'}
                    onChange={(e) => handleProceedingChange(index, 'status', e.target.value)}
                    options={statusOptions}
                    required
                  />
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addProceeding}
              className="w-full py-2 px-4 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
            >
              + Dodaj postępowanie
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StateAndAuthoritiesForm;
