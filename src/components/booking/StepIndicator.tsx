'use client';

interface Step {
  label: string;
  icon: string;
}

interface StepIndicatorProps {
  currentStep: number;
  steps: Step[];
  onStepClick?: (step: number) => void;
}

export default function StepIndicator({ currentStep, steps, onStepClick }: StepIndicatorProps) {
  return (
    <div className="w-full overflow-x-auto">
      <div className="flex min-w-max items-center justify-center px-4 py-4">
        {steps.map((step, idx) => {
          const isCompleted = idx < currentStep;
          const isCurrent = idx === currentStep;
          const isClickable = onStepClick && idx < currentStep;

          return (
            <div key={idx} className="flex items-center">
              {/* Step circle */}
              <button
                onClick={() => isClickable && onStepClick(idx)}
                disabled={!isClickable}
                className={`flex flex-col items-center gap-1 transition-all ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                    isCompleted
                      ? 'bg-rose-400 text-white shadow-md'
                      : isCurrent
                        ? 'bg-white text-rose-500 ring-2 ring-rose-400 shadow-lg scale-110'
                        : 'bg-neutral-100 text-neutral-400'
                  }`}
                >
                  {isCompleted ? (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <span>{step.icon}</span>
                  )}
                </div>
                <span
                  className={`max-w-14 text-center text-[10px] font-medium leading-tight ${
                    isCurrent ? 'text-rose-500' : isCompleted ? 'text-rose-400' : 'text-neutral-400'
                  }`}
                >
                  {step.label}
                </span>
              </button>

              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div
                  className={`mx-1 h-0.5 w-8 rounded transition-all sm:w-12 ${
                    idx < currentStep ? 'bg-rose-400' : 'bg-neutral-200'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
