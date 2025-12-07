import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

const NavigationButtons = ({ 
  currentStep, 
  totalSteps, 
  onPrevious, 
  onNext, 
  onSubmit,
  loading = false,
  progress = null
}) => {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;
  const isReadyToSubmit = progress?.allCompleted || false;

  const handleSubmitClick = () => {
   
    onSubmit();
  };

  return (
    <div className="hidden lg:flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
      <button
        onClick={onPrevious}
        disabled={isFirstStep || loading}
        className="flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ArrowLeft size={16} className="mr-2" /> Wstecz
      </button>

      {isLastStep ? (
        <button
          onClick={handleSubmitClick}
          disabled={loading}
          className={`flex items-center px-6 py-2 text-sm font-medium text-white rounded-md shadow-sm disabled:opacity-50 disabled:cursor-not-allowed ${
            isReadyToSubmit 
              ? 'bg-green-600 hover:bg-green-700 shadow-green-200' 
              : 'bg-yellow-600 hover:bg-yellow-700 shadow-yellow-200'
          }`}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Wysyłanie...
            </>
          ) : (
            <>
              Wyślij zgłoszenie <CheckCircle size={16} className="ml-2" />
            </>
          )}
        </button>
      ) : (
        <button
          onClick={onNext}
          disabled={loading}
          className="flex items-center px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 shadow-sm shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Zapisywanie...
            </>
          ) : (
            <>
              Dalej <ArrowRight size={16} className="ml-2" />
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default NavigationButtons;
