import React from 'react';
import Checkbox from '../ui/Checkbox';
import SectionHeader from '../ui/SectionHeader';

const OrganizationAndBhpForm = ({ formData, onChange, errors = {} }) => {
  const handleChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Organizacja pracy i BHP"
        description="Informacje o organizacji pracy, przestrzeganiu przepisów BHP oraz przygotowaniu zawodowym"
      />

      <div>
        <h3 className="text-lg font-medium text-slate-900 mb-4">Asekuracja i organizacja pracy</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Czy przy wykonywaniu pracy stosowana była asekuracja?"
            checked={formData.usedBelaying || false}
            onChange={(checked) => handleChange('usedBelaying', checked)}
            description="Dotyczy prac na wysokości lub w innych miejscach wymagających zabezpieczenia"
          />

          <Checkbox
            label="Czy pracę można było wykonać samodzielnie?"
            checked={formData.jobCanBeDoneAlone || false}
            onChange={(checked) => handleChange('jobCanBeDoneAlone', checked)}
          />

          {!formData.jobCanBeDoneAlone && (
            <div className="ml-7 border-l-2 border-blue-200 pl-4">
              <Checkbox
                label="Czy praca powinna być wykonana przez dwie osoby?"
                checked={formData.jobShouldBeDoneByTwoPeople || false}
                onChange={(checked) => handleChange('jobShouldBeDoneByTwoPeople', checked)}
              />
            </div>
          )}
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Przestrzeganie przepisów BHP</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Czy przestrzegałeś/aś przepisów BHP?"
            checked={formData.bhpFollowed || false}
            onChange={(checked) => handleChange('bhpFollowed', checked)}
          />

          {!formData.bhpFollowed && (
            <div className="ml-7 border-l-2 border-red-200 pl-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Opisz jakie przepisy BHP zostały naruszone *
              </label>
              <textarea
                value={formData.bhpViolationsDescription || ''}
                onChange={(e) => handleChange('bhpViolationsDescription', e.target.value)}
                rows={3}
                className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="Szczegółowy opis naruszonych przepisów (min. 10 znaków)"
              />
              {errors.bhpViolationsDescription && (
                <p className="mt-1 text-sm text-red-600">{errors.bhpViolationsDescription}</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Przygotowanie zawodowe</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Czy posiadasz przygotowanie zawodowe do wykonywanej pracy?"
            checked={formData.hasProfessionalPreparation || false}
            onChange={(checked) => handleChange('hasProfessionalPreparation', checked)}
          />

          {formData.hasProfessionalPreparation && (
            <div className="ml-7 border-l-2 border-blue-200 pl-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Opis przygotowania zawodowego *
              </label>
              <textarea
                value={formData.professionalPreparationDescription || ''}
                onChange={(e) => handleChange('professionalPreparationDescription', e.target.value)}
                rows={3}
                className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="Opisz wykształcenie, kursy, certyfikaty, doświadczenie (min. 10 znaków)"
              />
              {errors.professionalPreparationDescription && (
                <p className="mt-1 text-sm text-red-600">{errors.professionalPreparationDescription}</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Szkolenia BHP i ocena ryzyka</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Czy odbyłeś/aś szkolenie BHP?"
            checked={formData.tookBhpTraining || false}
            onChange={(checked) => handleChange('tookBhpTraining', checked)}
          />

          <Checkbox
            label="Czy została przeprowadzona ocena ryzyka zawodowego dla tego stanowiska?"
            checked={formData.hasRiskAssessment || false}
            onChange={(checked) => handleChange('hasRiskAssessment', checked)}
          />

          {formData.hasRiskAssessment && (
            <div className="ml-7 border-l-2 border-blue-200 pl-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Środki zmniejszające ryzyko
              </label>
              <textarea
                value={formData.riskReductionMeasures || ''}
                onChange={(e) => handleChange('riskReductionMeasures', e.target.value)}
                rows={3}
                className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                placeholder="Opisz jakie środki zapobiegawcze zostały wdrożone"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrganizationAndBhpForm;
