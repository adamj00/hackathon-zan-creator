import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { accidentNotificationApi } from '../services/api';
import { 
  WorkAndCourseForm, 
  OrganizationAndBhpForm, 
  StateAndAuthoritiesForm, 
  MedicalAndSickLeaveForm,
  ExplanationSummary
} from './explanation-sections';
import { NavigationButtons, Header } from './layout';
import ExplanationStepper from './layout/ExplanationStepper';
import LoadingSpinner from './ui/LoadingSpinner';

const STEPS = [
  {
    id: 1,
    title: 'Praca i przebieg',
    description: 'Czynności i przebieg wypadku',
    component: WorkAndCourseForm,
    apiKey: 'workAndCourse',
    updateMethod: 'updateWorkAndCourse'
  },
  {
    id: 2,
    title: 'Organizacja i BHP',
    description: 'Organizacja pracy i przepisy BHP',
    component: OrganizationAndBhpForm,
    apiKey: 'organizationAndBhp',
    updateMethod: 'updateOrganizationAndBhp'
  },
  {
    id: 3,
    title: 'Stan i organy',
    description: 'Trzeźwość i postępowania',
    component: StateAndAuthoritiesForm,
    apiKey: 'stateAndAuthorities',
    updateMethod: 'updateStateAndAuthorities'
  },
  {
    id: 4,
    title: 'Leczenie i L4',
    description: 'Pomoc medyczna i zwolnienie',
    component: MedicalAndSickLeaveForm,
    apiKey: 'medicalAndSickLeave',
    updateMethod: 'updateMedicalAndSickLeave'
  },
  {
    id: 5,
    title: 'Podsumowanie',
    description: 'Przegląd i zakończenie',
    component: ExplanationSummary,
    apiKey: null, // No API call for summary
    updateMethod: null
  }
];

const ExplanationWizard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState(null);

  // Load initial data
  useEffect(() => {
    loadExplanations();
  }, [id]);

  const loadExplanations = async () => {
    try {
      setLoading(true);
      const data = await accidentNotificationApi.getExplanations(id);
      
      // Initialize form data with loaded values or defaults
      setFormData({
        workAndCourse: data.workAndCourse || getDefaultWorkAndCourse(),
        organizationAndBhp: data.organizationAndBhp || getDefaultOrganizationAndBhp(),
        stateAndAuthorities: data.stateAndAuthorities || getDefaultStateAndAuthorities(),
        medicalAndSickLeave: data.medicalAndSickLeave || getDefaultMedicalAndSickLeave()
      });
    } catch (error) {
      console.error('Failed to load explanations:', error);
      showNotification('Nie udało się wczytać danych wyjaśnień', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getDefaultWorkAndCourse = () => ({
    activitiesBeforeAccident: '',
    sequenceOfEvents: '',
    circumstancesDescription: '',
    causeDescription: '',
    usedMachine: false,
    usedProtectiveMeasures: false
  });

  const getDefaultOrganizationAndBhp = () => ({
    usedBelaying: false,
    jobCanBeDoneAlone: true,
    bhpFollowed: true,
    hasProfessionalPreparation: true,
    tookBhpTraining: true,
    hasRiskAssessment: false
  });

  const getDefaultStateAndAuthorities = () => ({
    wasIntoxicated: false,
    wasUnderInfluence: false,
    wasTested: false,
    authoritiesInvolved: false
  });

  const getDefaultMedicalAndSickLeave = () => ({
    medicalHelpProvided: false,
    wasOnSickLeaveThatDay: false
  });

  const validateCurrentStep = () => {
    const step = STEPS[currentStep - 1];
    const data = formData[step.apiKey];
    const newErrors = {};

    // Validation logic for each step
    switch (step.apiKey) {
      case 'workAndCourse':
        if (!data.activitiesBeforeAccident || data.activitiesBeforeAccident.length < 10) {
          newErrors.activitiesBeforeAccident = 'Opis musi zawierać minimum 10 znaków';
        }
        if (!data.sequenceOfEvents || data.sequenceOfEvents.length < 10) {
          newErrors.sequenceOfEvents = 'Opis musi zawierać minimum 10 znaków';
        }
        if (!data.circumstancesDescription || data.circumstancesDescription.length < 10) {
          newErrors.circumstancesDescription = 'Opis musi zawierać minimum 10 znaków';
        }
        if (!data.causeDescription || data.causeDescription.length < 10) {
          newErrors.causeDescription = 'Opis musi zawierać minimum 10 znaków';
        }
        if (data.usedMachine) {
          if (!data.machine?.name) {
            newErrors['machine.name'] = 'Pole wymagane';
          }
          if (!data.machine?.type) {
            newErrors['machine.type'] = 'Pole wymagane';
          }
        }
        if (data.usedProtectiveMeasures && !data.protectiveMeasures) {
          newErrors.protectiveMeasures = 'Pole wymagane';
        }
        break;

      case 'organizationAndBhp':
        if (!data.bhpFollowed && (!data.bhpViolationsDescription || data.bhpViolationsDescription.length < 10)) {
          newErrors.bhpViolationsDescription = 'Opis naruszenia musi zawierać minimum 10 znaków';
        }
        if (data.hasProfessionalPreparation && (!data.professionalPreparationDescription || data.professionalPreparationDescription.length < 10)) {
          newErrors.professionalPreparationDescription = 'Opis przygotowania musi zawierać minimum 10 znaków';
        }
        break;

      case 'stateAndAuthorities':
        if (data.wasTested && !data.whoTested) {
          newErrors.whoTested = 'Pole wymagane';
        }
        break;

      case 'medicalAndSickLeave':
        if (data.medicalHelpProvided && !data.facilityName) {
          newErrors.facilityName = 'Pole wymagane';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveAndNext = async () => {
    const step = STEPS[currentStep - 1];
    
    // If we're on the summary step, just move forward
    if (step.apiKey === null) {
      setCurrentStep(currentStep + 1);
      return;
    }

    if (!validateCurrentStep()) {
      showNotification('Uzupełnij wymagane pola', 'error');
      return;
    }

    const data = formData[step.apiKey];

    try {
      setSaving(true);
      setErrors({});
      
      await accidentNotificationApi[step.updateMethod](id, data);
      
      showNotification('Zapisano zmiany', 'success');
      
      if (currentStep < STEPS.length) {
        setCurrentStep(currentStep + 1);
        // Smooth scroll to top on step change
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Failed to save:', error);
      
      // Handle validation errors from backend
      if (error.status === 400 && typeof error.response === 'object') {
        try {
          const backendErrors = JSON.parse(error.response);
          setErrors(backendErrors);
          showNotification('Popraw błędy walidacji', 'error');
          // Scroll to first error
          setTimeout(() => {
            const firstError = document.querySelector('.text-red-600');
            if (firstError) {
              firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }, 100);
        } catch {
          showNotification('Nie udało się zapisać zmian', 'error');
        }
      } else {
        showNotification('Nie udało się zapisać zmian', 'error');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    } else {
      navigate(`/notifications/${id}`);
    }
  };

  const handleStepChange = (stepId) => {
    setCurrentStep(stepId);
    setErrors({});
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormDataChange = (apiKey, data) => {
    setFormData(prev => ({
      ...prev,
      [apiKey]: data
    }));
  };

  const handleFinish = () => {
    showNotification('Wyjaśnienia zostały zapisane', 'success');
    navigate('/');
  };

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Alt + Arrow Left = Previous step
      if (e.altKey && e.key === 'ArrowLeft' && currentStep > 1) {
        handleBack();
      }
      // Alt + Arrow Right = Next step (only on summary)
      if (e.altKey && e.key === 'ArrowRight' && currentStep === STEPS.length) {
        handleFinish();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentStep]);

  if (loading) {
    return <LoadingSpinner />;
  }

  const currentStepData = STEPS[currentStep - 1];
  const FormComponent = currentStepData.component;

  return (
    <div className="min-h-screen bg-slate-50">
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

      {/* Header */}
      <Header
        breadcrumbs={[
          { label: 'Strona główna', href: true, onClick: () => navigate('/') },
          { label: 'Lista zgłoszeń', href: true, onClick: () => navigate('/notifications') },
          { label: `Zgłoszenie #${id}`, href: true, onClick: () => navigate(`/notifications/${id}`) },
          { label: 'Wyjaśnienia poszkodowanego' }
        ]}
        title="Wyjaśnienia poszkodowanego"
      />

      {/* Progress Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-3">
              <span className="text-slate-600">
                Krok {currentStep} z {STEPS.length}
              </span>
              {saving && (
                <span className="flex items-center gap-1 text-blue-600 text-xs">
                  <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Zapisywanie...
                </span>
              )}
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 transition-all duration-300 ease-out"
                    style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
                  />
                </div>
                <span className="text-slate-600 font-medium">
                  {Math.round((currentStep / STEPS.length) * 100)}%
                </span>
              </div>
              <div className="hidden md:block text-xs text-slate-500">
                <kbd className="px-2 py-1 bg-slate-100 rounded border border-slate-300">Alt</kbd> + 
                <kbd className="px-2 py-1 bg-slate-100 rounded border border-slate-300 ml-1">←</kbd> / 
                <kbd className="px-2 py-1 bg-slate-100 rounded border border-slate-300 ml-1">→</kbd>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Stepper - left sidebar (hidden on mobile) */}
          <div className="hidden lg:block lg:col-span-3">
            <ExplanationStepper
              steps={STEPS}
              currentStep={currentStep}
              onStepClick={handleStepChange}
            />
          </div>

          {/* Mobile Stepper - horizontal dots */}
          <div className="lg:hidden mb-6">
            <div className="flex items-center justify-center gap-2">
              {STEPS.map((step) => (
                <button
                  key={step.id}
                  onClick={() => handleStepChange(step.id)}
                  className={`h-2 rounded-full transition-all ${
                    step.id === currentStep 
                      ? 'w-8 bg-blue-600' 
                      : step.id < currentStep
                        ? 'w-2 bg-green-500'
                        : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`Krok ${step.id}: ${step.title}`}
                />
              ))}
            </div>
            <p className="text-center text-sm text-slate-600 mt-3">
              {STEPS[currentStep - 1]?.title}
            </p>
          </div>

          {/* Form content */}
          <div className="col-span-1 lg:col-span-9">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              {currentStepData.apiKey === null ? (
                <FormComponent
                  formData={formData}
                  onFinish={handleFinish}
                  onBack={() => setCurrentStep(currentStep - 1)}
                />
              ) : (
                <>
                  <FormComponent
                    formData={formData[currentStepData.apiKey]}
                    onChange={(data) => handleFormDataChange(currentStepData.apiKey, data)}
                    errors={errors}
                  />

                  {/* Navigation buttons */}
                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <NavigationButtons
                      onBack={handleBack}
                      onNext={handleSaveAndNext}
                      backLabel={currentStep === 1 ? 'Wróć do zgłoszenia' : 'Wstecz'}
                      nextLabel={currentStep === STEPS.length ? 'Zakończ wyjaśnienia' : 'Zapisz i dalej'}
                      loading={saving}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplanationWizard;
