import React from 'react';
import { CheckCircle, Lock } from 'lucide-react';

const ExplanationStepper = ({ steps, currentStep, onStepClick }) => {
  return (
    <nav className="w-full lg:w-72 shrink-0">
      <div className="sticky top-24 space-y-2">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isPast = currentStep > step.id;
          const isNext = currentStep + 1 === step.id;
          const isLocked = currentStep + 1 < step.id;

          return (
            <div key={step.id} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className={`absolute left-5 top-12 w-0.5 h-6 transition-colors ${
                  isPast ? 'bg-green-300' : 'bg-slate-200'
                }`} />
              )}
              
              <button
                onClick={() => !isLocked && onStepClick(step.id)}
                disabled={isLocked}
                className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all group ${
                  isActive 
                    ? 'bg-white shadow-lg ring-2 ring-blue-500 scale-105' 
                    : isPast
                      ? 'bg-white shadow-sm hover:shadow-md'
                      : isNext
                        ? 'bg-white border-2 border-dashed border-blue-300 hover:border-blue-400'
                        : 'bg-slate-50 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : isPast 
                      ? 'bg-green-100 text-green-700 group-hover:bg-green-200' 
                      : isNext
                        ? 'bg-blue-50 text-blue-600'
                        : 'bg-slate-200 text-slate-400'
                }`}>
                  {isPast ? (
                    <CheckCircle size={22} />
                  ) : isLocked ? (
                    <Lock size={18} />
                  ) : (
                    <span className="text-base font-bold">{step.id}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold truncate ${
                    isActive ? 'text-blue-700' : isPast ? 'text-slate-800' : 'text-slate-600'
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

export default ExplanationStepper;
