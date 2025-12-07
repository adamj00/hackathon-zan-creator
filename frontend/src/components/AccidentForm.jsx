import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header, Stepper, MobileStepper, NavigationButtons } from './layout';
import {
  InjuredPersonForm,
  BusinessInfoForm,
  ReporterForm,
  AccidentDetailsForm,
  MachineForm,
  WitnessesForm,
  ProceedingForm,
  SummaryForm
} from './form-sections';
import { LoadingSpinner } from './ui';
import { STEPS } from '../constants/steps';
import { INITIAL_FORM_STATE } from '../constants/initialFormState';
import { accidentNotificationApi, ApiError } from '../services/api';
import { transformToApi, transformFromApi } from '../utils/apiTransformers';

export default function AccidentForm() {
  const { id: draftId } = useParams();
  const navigate = useNavigate();
  const [readOnly, setReadOnly] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [witnessesToDelete, setWitnessesToDelete] = useState([]);
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState(null);
  const [progress, setProgress] = useState({
    injuredPersonCompleted: false,
    businessInfoCompleted: false,
    reporterCompleted: false,
    accidentDetailsCompleted: false,
    machineCompleted: false,
    witnessesCompleted: false,
    proceedingCompleted: false,
    allCompleted: false
  });

  // Fetch progress from API
  const fetchProgress = async (id) => {
    try {
      const progressData = await accidentNotificationApi.getProgress(id);
      setProgress(progressData);
      console.log('Progress updated:', progressData);
    } catch (err) {
      console.error('Failed to fetch progress:', err);
    }
  };

  // Load existing notification data
  useEffect(() => {
    const loadNotification = async () => {
      if (!draftId) return;

      try {
        setInitializing(true);
        const data = await accidentNotificationApi.get(draftId);
        
        // Check if submitted
        if (data.status === 'SUBMITTED') {
          setReadOnly(true);
        }
        
        // Transform API data to form format
        setFormData({
          injuredPerson: transformFromApi.injuredPerson(data.injuredPerson),
          businessInfo: transformFromApi.businessInfo(data.businessInfo),
          reporter: transformFromApi.reporter(data.reporter),
          accidentDetails: transformFromApi.accidentDetails(data.accidentDetails),
          machine: transformFromApi.machine(data.machine),
          proceeding: transformFromApi.proceeding(data.proceeding),
          witnesses: data.witnesses?.map(transformFromApi.witness) || []
        });

        await fetchProgress(draftId);
      } catch (err) {
        console.error('Failed to load notification:', err);
        setError('Nie udało się załadować danych zawiadomienia');
      } finally {
        setInitializing(false);
      }
    };

    loadNotification();
  }, [draftId]);

  // Helper functions for updating form data
  const updateSection = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const updateNested = (section, nestedObj, field, value) => {
    if ((section === 'machine' || section === 'proceeding') && nestedObj === null) {
      setFormData(prev => ({
        ...prev,
        [section]: { ...prev[section], [field]: value }
      }));
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [nestedObj]: { ...prev[section][nestedObj], [field]: value }
      }
    }));
  };

  const handleWitnessChange = (action, witness, index) => {
    if (action === 'delete') {
      if (witness.id && !witness._isNew) {
        setWitnessesToDelete(prev => [...prev, witness.id]);
      }
      setFormData(prev => ({
        ...prev,
        witnesses: prev.witnesses.filter((_, i) => i !== index)
      }));
    }
  };

  // Save current step data to API
  const saveCurrentStep = async () => {
    if (!draftId) {
      throw new Error('Draft ID not available');
    }

    setLoading(true);
    setError(null);

    try {
      switch (currentStep) {
        case 0:
          await accidentNotificationApi.updateInjuredPerson(
            draftId,
            transformToApi.injuredPerson(formData.injuredPerson)
          );
          break;

        case 1:
          await accidentNotificationApi.updateBusinessInfo(
            draftId,
            transformToApi.businessInfo(formData.businessInfo)
          );
          break;

        case 2:
          await accidentNotificationApi.updateReporter(
            draftId,
            transformToApi.reporter(formData.reporter, formData.reporter.isInjuredPerson)
          );
          break;

        case 3:
          await accidentNotificationApi.updateAccidentDetails(
            draftId,
            transformToApi.accidentDetails(formData.accidentDetails, formData.proceeding)
          );
          break;

        case 4:
          if (formData.accidentDetails.machineInvolved) {
            await accidentNotificationApi.updateMachine(
              draftId,
              transformToApi.machine(formData.machine)
            );
          }
          // Mark machine section as completed
          await accidentNotificationApi.markMachine(draftId);
          break;

        case 5:
          for (const witnessId of witnessesToDelete) {
            await accidentNotificationApi.removeWitness(draftId, witnessId);
          }
          setWitnessesToDelete([]);

          for (const witness of formData.witnesses) {
            const witnessData = transformToApi.witness(witness);
            
            if (witness._isNew) {
              await accidentNotificationApi.addWitness(draftId, witnessData);
            } else if (witness._isModified && witness.id) {
              await accidentNotificationApi.updateWitness(draftId, witness.id, witnessData);
            }
          }

          setFormData(prev => ({
            ...prev,
            witnesses: prev.witnesses.map(w => {
              const { _isNew, _isModified, ...cleanWitness } = w;
              return cleanWitness;
            })
          }));

          // Mark witnesses section as completed
          await accidentNotificationApi.markWitnesses(draftId);
          break;

        case 6:
          await accidentNotificationApi.updateAccidentDetails(
            draftId,
            transformToApi.accidentDetails(formData.accidentDetails, formData.proceeding)
          );
          break;

        case 7:
          break;

        default:
          break;
      }
      console.log(`Step ${currentStep} saved successfully`);
      
      await fetchProgress(draftId);
    } catch (err) {
      console.error('Failed to save step:', err);
      if (err instanceof ApiError) {
        throw new Error(`Błąd zapisu: ${err.message}`);
      }
      throw new Error('Nie udało się zapisać danych. Spróbuj ponownie.');
    } finally {
      setLoading(false);
    }
  };

  const validateCurrentStep = () => {
    const step = STEPS[currentStep];
    const newErrors = {};

    switch (step.id) {
      case 'injured':
        // Required fields
        if (!formData.injuredPerson.firstName?.trim()) {
          newErrors['injuredPerson.firstName'] = 'Pole wymagane';
        }
        if (!formData.injuredPerson.lastName?.trim()) {
          newErrors['injuredPerson.lastName'] = 'Pole wymagane';
        }
        if (!formData.injuredPerson.pesel?.trim()) {
          newErrors['injuredPerson.pesel'] = 'Pole wymagane';
        } else if (!/^\d{11}$/.test(formData.injuredPerson.pesel)) {
          newErrors['injuredPerson.pesel'] = 'PESEL musi zawierać 11 cyfr';
        }
        if (!formData.injuredPerson.dateOfBirth?.trim()) {
          newErrors['injuredPerson.dateOfBirth'] = 'Pole wymagane';
        }
        if (!formData.injuredPerson.placeOfBirth?.trim()) {
          newErrors['injuredPerson.placeOfBirth'] = 'Pole wymagane';
        }
        if (!formData.injuredPerson.phoneNumber?.trim()) {
          newErrors['injuredPerson.phoneNumber'] = 'Pole wymagane';
        }
        // Address validation
        if (!formData.injuredPerson.residenceAddress?.street?.trim()) {
          newErrors['injuredPerson.address.street'] = 'Pole wymagane';
        }
        if (!formData.injuredPerson.residenceAddress?.buildingNumber?.trim()) {
          newErrors['injuredPerson.address.buildingNumber'] = 'Pole wymagane';
        }
        if (!formData.injuredPerson.residenceAddress?.city?.trim()) {
          newErrors['injuredPerson.address.city'] = 'Pole wymagane';
        }
        if (!formData.injuredPerson.residenceAddress?.postalCode?.trim()) {
          newErrors['injuredPerson.address.postalCode'] = 'Pole wymagane';
        } else if (!/^\d{2}-\d{3}$/.test(formData.injuredPerson.residenceAddress.postalCode)) {
          newErrors['injuredPerson.address.postalCode'] = 'Format: XX-XXX';
        }
        if (!formData.injuredPerson.residenceAddress?.country?.trim()) {
          newErrors['injuredPerson.address.country'] = 'Pole wymagane';
        }
        // Identity document validation
        if (!formData.injuredPerson.identityDocument?.type?.trim()) {
          newErrors['injuredPerson.identityDocument.type'] = 'Pole wymagane';
        }
        if (!formData.injuredPerson.identityDocument?.number?.trim()) {
          newErrors['injuredPerson.identityDocument.number'] = 'Pole wymagane';
        }
        break;

      case 'business':
        if (!formData.businessInfo.businessName?.trim()) {
          newErrors['businessInfo.businessName'] = 'Pole wymagane';
        }
        if (!formData.businessInfo.nip?.trim()) {
          newErrors['businessInfo.nip'] = 'Pole wymagane';
        } else if (!/^\d{10}$/.test(formData.businessInfo.nip.replace(/-/g, ''))) {
          newErrors['businessInfo.nip'] = 'NIP musi zawierać 10 cyfr';
        }
        if (!formData.businessInfo.regon?.trim()) {
          newErrors['businessInfo.regon'] = 'Pole wymagane';
        }
        // Business address validation
        if (!formData.businessInfo.businessAddress?.street?.trim()) {
          newErrors['businessInfo.businessAddress.street'] = 'Pole wymagane';
        }
        if (!formData.businessInfo.businessAddress?.buildingNumber?.trim()) {
          newErrors['businessInfo.businessAddress.buildingNumber'] = 'Pole wymagane';
        }
        if (!formData.businessInfo.businessAddress?.city?.trim()) {
          newErrors['businessInfo.businessAddress.city'] = 'Pole wymagane';
        }
        if (!formData.businessInfo.businessAddress?.postalCode?.trim()) {
          newErrors['businessInfo.businessAddress.postalCode'] = 'Pole wymagane';
        } else if (!/^\d{2}-\d{3}$/.test(formData.businessInfo.businessAddress.postalCode)) {
          newErrors['businessInfo.businessAddress.postalCode'] = 'Format: XX-XXX';
        }
        break;

      case 'reporter':
        if (!formData.reporter.isInjuredPerson) {
          if (!formData.reporter.firstName?.trim()) {
            newErrors['reporter.firstName'] = 'Pole wymagane';
          }
          if (!formData.reporter.lastName?.trim()) {
            newErrors['reporter.lastName'] = 'Pole wymagane';
          }
          if (!formData.reporter.pesel?.trim()) {
            newErrors['reporter.pesel'] = 'Pole wymagane';
          } else if (!/^\d{11}$/.test(formData.reporter.pesel)) {
            newErrors['reporter.pesel'] = 'PESEL musi zawierać 11 cyfr';
          }
          if (!formData.reporter.phoneNumber?.trim()) {
            newErrors['reporter.phoneNumber'] = 'Pole wymagane';
          }
        }
        if (formData.reporter.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.reporter.email)) {
          newErrors['reporter.email'] = 'Nieprawidłowy format email';
        }
        break;

      case 'details':
        if (!formData.accidentDetails.accidentDate?.trim()) {
          newErrors['accidentDetails.accidentDate'] = 'Pole wymagane';
        }
        if (!formData.accidentDetails.accidentTime?.trim()) {
          newErrors['accidentDetails.accidentTime'] = 'Pole wymagane';
        }
        if (!formData.accidentDetails.plannedWorkStartTime?.trim()) {
          newErrors['accidentDetails.plannedWorkStartTime'] = 'Pole wymagane';
        }
        if (!formData.accidentDetails.plannedWorkEndTime?.trim()) {
          newErrors['accidentDetails.plannedWorkEndTime'] = 'Pole wymagane';
        }
        if (!formData.accidentDetails.placeDescription?.trim()) {
          newErrors['accidentDetails.accidentPlace'] = 'Pole wymagane';
        }
        if (!formData.accidentDetails.circumstancesDescription?.trim()) {
          newErrors['accidentDetails.accidentCircumstances'] = 'Pole wymagane';
        } else if (formData.accidentDetails.circumstancesDescription.length < 20) {
          newErrors['accidentDetails.accidentCircumstances'] = 'Opis musi zawierać minimum 20 znaków';
        }
        if (!formData.accidentDetails.injuriesDescription?.trim()) {
          newErrors['accidentDetails.injuryDescription'] = 'Pole wymagane';
        } else if (formData.accidentDetails.injuriesDescription.length < 10) {
          newErrors['accidentDetails.injuryDescription'] = 'Opis musi zawierać minimum 10 znaków';
        }
        break;

      case 'machine':
        if (formData.accidentDetails.machineInvolved) {
          if (!formData.machine.name?.trim()) {
            newErrors['machine.name'] = 'Pole wymagane';
          }
          if (!formData.machine.type?.trim()) {
            newErrors['machine.type'] = 'Pole wymagane';
          }
        }
        break;

      case 'witnesses':
        // Optional section, no required fields
        break;

      case 'proceeding':
        // Optional section, no required fields
        break;

      case 'summary':
        // No validation for summary
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePrevious = () => {
    setCurrentStep(current => Math.max(0, current - 1));
    setError(null);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = async () => {
    if (readOnly) {
      setCurrentStep(current => Math.min(STEPS.length - 1, current + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Validate before saving
    if (!validateCurrentStep()) {
      showNotification('Uzupełnij wymagane pola', 'error');
      // Scroll to first error
      setTimeout(() => {
        const firstError = document.querySelector('.text-red-600');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
      return;
    }

    try {
      setErrors({});
      await saveCurrentStep();
      showNotification('Zapisano zmiany', 'success');
      setCurrentStep(current => Math.min(STEPS.length - 1, current + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message);
      showNotification('Nie udało się zapisać zmian', 'error');
    }
  };

  const handleSubmit = async () => {
    if (!draftId || readOnly) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await accidentNotificationApi.submit(draftId);
      showNotification('Formularz został wysłany pomyślnie!');
      console.log('Form submitted successfully for draft ID:', draftId);
      navigate('/notifications');
    } catch (err) {
      console.error('Failed to submit:', err);
      const errorMsg = 'Nie udało się wysłać formularza. Sprawdź czy wszystkie wymagane pola są wypełnione.';
      setError(errorMsg);
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    const confirmed = window.confirm(
      'Czy na pewno chcesz anulować i usunąć to zgłoszenie? Ta operacja jest nieodwracalna.'
    );
    
    if (confirmed) {
      try {
        setLoading(true);
        await accidentNotificationApi.deleteNotification(draftId);
        navigate('/notifications');
      } catch (err) {
        console.error('Failed to delete notification:', err);
        alert('Nie udało się usunąć zgłoszenia.');
        setLoading(false);
      }
    }
  };

  const renderCurrentStep = () => {
    if (loading) {
      return <LoadingSpinner />;
    }

    const props = {
      updateSection: readOnly ? () => {} : updateSection,
      updateNested: readOnly ? () => {} : updateNested,
      errors
    };

    switch(currentStep) {
      case 0:
        return <InjuredPersonForm data={formData.injuredPerson} {...props} />;
      case 1:
        return <BusinessInfoForm data={formData.businessInfo} {...props} />;
      case 2:
        return <ReporterForm data={formData.reporter} {...props} />;
      case 3:
        return <AccidentDetailsForm data={formData.accidentDetails} updateSection={props.updateSection} errors={errors} />;
      case 4:
        return (
          <MachineForm 
            machine={{ ...formData.machine, machineInvolved: formData.accidentDetails.machineInvolved }}
            {...props}
          />
        );
      case 5:
        return (
          <WitnessesForm 
            witnesses={formData.witnesses}
            setFormData={readOnly ? () => {} : setFormData}
            onWitnessChange={readOnly ? () => {} : handleWitnessChange}
            errors={errors}
          />
        );
      case 6:
        return <ProceedingForm proceeding={formData.proceeding} updateNested={props.updateNested} errors={errors} />;
      case 7:
        return <SummaryForm formData={formData} draftId={draftId} progress={progress} />;
      default:
        return null;
    }
  };

  if (initializing) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  if (error && !formData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
        <Header />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <h2 className="text-xl font-semibold text-red-900 mb-2">Błąd ładowania</h2>
            <p className="text-red-700">{error}</p>
            <button
              onClick={() => navigate('/notifications')}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Powrót do listy
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-20 right-4 z-50 px-6 py-4 rounded-lg shadow-xl animate-slide-in-right flex items-center gap-3 ${
          notification.type === 'error' ? 'bg-red-500' : 
          notification.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
        } text-white min-w-[300px]`}>
          <div className="flex-shrink-0">
            {notification.type === 'success' && (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            )}
            {notification.type === 'error' && (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      <Header
        breadcrumbs={[
          { label: 'Strona główna', href: true, onClick: () => navigate('/') },
          { label: 'Lista zgłoszeń', href: true, onClick: () => navigate('/notifications') },
          { label: `Zgłoszenie #${draftId}` }
        ]}
        title={readOnly ? 'Podgląd zgłoszenia' : 'Edycja zgłoszenia'}
      />

      {/* Progress Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-3">
              <span className="text-slate-600">
                Krok {currentStep + 1} z {STEPS.length}
              </span>
              {loading && (
                <span className="flex items-center gap-1 text-blue-600 text-xs">
                  <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Zapisywanie...
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-300 ease-out"
                  style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
                />
              </div>
              <span className="text-slate-600 font-medium">
                {Math.round(((currentStep + 1) / STEPS.length) * 100)}%
              </span>
            </div>
            {!readOnly && (
              <button
                onClick={handleCancel}
                disabled={loading}
                className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
              >
                Anuluj zgłoszenie
              </button>
            )}
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Stepper */}
        <div className="hidden lg:block lg:col-span-3">
          <Stepper 
            steps={STEPS}
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            progress={progress}
          />
        </div>

        {/* Mobile Stepper */}
        <div className="lg:hidden">
          <MobileStepper
            currentStep={currentStep}
            totalSteps={STEPS.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onSubmit={handleSubmit}
            loading={loading}
            progress={progress}
          />
        </div>

        <div className="col-span-1 lg:col-span-9 bg-white shadow-sm ring-1 ring-slate-200 rounded-xl p-6 lg:p-10 mb-20 lg:mb-0">
          {readOnly && (
            <div className="mb-6 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-green-900 mb-1">
                    Formularz został wysłany
                  </h4>
                  <p className="text-sm text-green-800 mb-3">
                    Ten formularz jest w trybie tylko do odczytu. Możesz teraz uzupełnić wyjaśnienia poszkodowanego.
                  </p>
                  <button
                    onClick={() => navigate(`/notifications/${draftId}/explanations`)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 shadow-sm transition-all hover:shadow-md"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Uzupełnij wyjaśnienia poszkodowanego
                  </button>
                </div>
              </div>
            </div>
          )}

          {renderCurrentStep()}

          {!readOnly && (
            <NavigationButtons
              currentStep={currentStep}
              totalSteps={STEPS.length}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onSubmit={handleSubmit}
              loading={loading}
              progress={progress}
            />
          )}
        </div>
      </div>
      </main>
    </div>
  );
}
