import React from 'react';
import { CheckCircle, Lock } from 'lucide-react';

const Stepper = ({ steps, currentStep, setCurrentStep, progress }) => {
  // Map step IDs to progress properties
  const getStepCompleted = (stepId) => {
    const mapping = {
      'injured': progress?.injuredPersonCompleted,
      'business': progress?.businessInfoCompleted,
      'reporter': progress?.reporterCompleted,
      'details': progress?.accidentDetailsCompleted,
      'machine': progress?.machineCompleted,
      'witnesses': progress?.witnessesCompleted,
      'proceeding': progress?.proceedingCompleted,
      'summary': progress?.allCompleted
    };
    return mapping[stepId] || false;
  };

  return (
    <nav className="hidden lg:block w-72 shrink-0">
      <div className="sticky top-24 space-y-2">
        {steps.map((step, idx) => {
          const isActive = currentStep === idx;
          const isCompleted = getStepCompleted(step.id);
          const isPast = idx < currentStep;
          const isNext = idx === currentStep + 1;
          const isLocked = idx > currentStep + 1;
          const Icon = step.icon;

          return (
            <div key={step.id} className="relative">
              
              
              <button
                onClick={() => !isLocked && setCurrentStep(idx)}
                disabled={isLocked}
                className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all group ${
                  isActive 
                    ? 'bg-white shadow-lg ring-2 ring-blue-500 scale-105' 
                    : isPast || isCompleted
                      ? 'bg-white shadow-sm hover:shadow-md'
                      : isNext
                        ? 'bg-white border-2 border-dashed border-blue-300 hover:border-blue-400'
                        : 'bg-slate-50 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : isPast || isCompleted 
                      ? 'bg-green-100 text-green-700 group-hover:bg-green-200' 
                      : isNext
                        ? 'bg-blue-50 text-blue-600'
                        : 'bg-slate-200 text-slate-400'
                }`}>
                  {isCompleted ? (
                    <CheckCircle size={22} />
                  ) : isLocked ? (
                    <Lock size={18} />
                  ) : (
                    <Icon size={20} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold truncate ${
                    isActive ? 'text-blue-700' : isPast || isCompleted ? 'text-slate-800' : 'text-slate-600'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{step.description}</p>
                </div>
                {isActive && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default Stepper;
