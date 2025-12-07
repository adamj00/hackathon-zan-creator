import React from 'react';
import { ArrowLeft } from 'lucide-react';

const MobileStepper = ({ currentStep, totalSteps, onPrevious, onNext, onSubmit, loading = false, progress = null }) => {
  const isLastStep = currentStep === totalSteps - 1;
  const isReadyToSubmit = progress?.allCompleted || false;

  const handleSubmitClick = () => {
   
    onSubmit();
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 z-20 flex justify-between items-center">
      <span className="text-sm font-semibold">
        Krok {currentStep + 1} z {totalSteps}
      </span>
      <div className="flex gap-2">
        <button 
          disabled={currentStep === 0 || loading}
          onClick={onPrevious}
          className="p-2 rounded-full bg-slate-100 disabled:opacity-50"
        >
          <ArrowLeft size={20} />
        </button>
        <button 
          onClick={isLastStep ? handleSubmitClick : onNext}
          disabled={loading}
          className={`px-4 py-2 text-white rounded-md text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed min-w-[100px] ${
            isLastStep && !isReadyToSubmit ? 'bg-yellow-600' : 'bg-blue-600'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            </div>
          ) : (
            isLastStep ? 'Wyślij' : 'Dalej'
          )}
        </button>
      </div>
    </div>
  );
};

export default MobileStepper;
