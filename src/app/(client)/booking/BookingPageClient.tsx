'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBooking } from '@/contexts/BookingContext';
import { SERVICE_PACKAGES } from '@/data/services';
import StepIndicator from '@/components/booking/StepIndicator';
import ServiceSelection from '@/components/booking/ServiceSelection';
import ColorSelection from '@/components/booking/ColorSelection';
import DesignSelection from '@/components/booking/DesignSelection';
import FingerDesigner from '@/components/booking/FingerDesigner';
import AdditionalServices from '@/components/booking/AdditionalServices';
import AppointmentPicker from '@/components/booking/AppointmentPicker';
import PaymentStep from '@/components/booking/PaymentStep';
import BookingConfirmation from '@/components/booking/BookingConfirmation';
import type { ServiceType } from '@/types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getSteps(serviceType: ServiceType | null, t: (k: any) => string) {
  const base = [
    { label: t('step.service'), icon: '✦' },
    { label: t('step.color'), icon: '🎨' },
  ];
  if (serviceType === 'simple_design' || serviceType === 'full_design') {
    base.push({ label: t('step.design'), icon: '✎' });
    base.push({ label: t('step.customize'), icon: '💅' });
  }
  base.push(
    { label: t('step.extras'), icon: '+' },
    { label: t('step.appointment'), icon: '📅' },
    { label: t('step.payment'), icon: '💳' },
    { label: t('step.confirm'), icon: '✅' }
  );
  return base;
}

export default function BookingPageClient() {
  const { t } = useLanguage();
  const { state, dispatch, nextStep, prevStep, goToStep } = useBooking();
  const searchParams = useSearchParams();

  useEffect(() => {
    const svcParam = searchParams.get('service') as ServiceType | null;
    if (svcParam && SERVICE_PACKAGES.find((p) => p.id === svcParam)) {
      dispatch({ type: 'SELECT_SERVICE', serviceType: svcParam });
    }
  }, [searchParams, dispatch]);

  const steps = getSteps(state.serviceType, t);
  const isDesignService =
    state.serviceType === 'simple_design' || state.serviceType === 'full_design';

  const renderStep = () => {
    const s = state.currentStep;
    if (s === 0) return <ServiceSelection />;
    if (s === 1) return <ColorSelection onNext={nextStep} />;
    if (isDesignService) {
      if (s === 2) return <DesignSelection onNext={nextStep} onBack={prevStep} />;
      if (s === 3) return <FingerDesigner onNext={nextStep} onBack={prevStep} />;
      if (s === 4) return <AdditionalServices onNext={nextStep} onBack={prevStep} />;
      if (s === 5) return <AppointmentPicker onNext={nextStep} onBack={prevStep} />;
      if (s === 6) return <PaymentStep onNext={nextStep} onBack={prevStep} />;
      if (s === 7) return <BookingConfirmation />;
    } else {
      if (s === 2) return <AdditionalServices onNext={nextStep} onBack={prevStep} />;
      if (s === 3) return <AppointmentPicker onNext={nextStep} onBack={prevStep} />;
      if (s === 4) return <PaymentStep onNext={nextStep} onBack={prevStep} />;
      if (s === 5) return <BookingConfirmation />;
    }
    return <ServiceSelection />;
  };

  const isConfirmation =
    (isDesignService && state.currentStep === 7) || (!isDesignService && state.currentStep === 5);

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      {state.currentStep > 0 && !isConfirmation && (
        <div className="sticky top-[57px] z-40 border-b border-rose-100 bg-white/95 backdrop-blur-sm shadow-sm">
          <StepIndicator
            currentStep={state.currentStep}
            steps={steps}
            onStepClick={(step) => {
              if (step < state.currentStep) goToStep(step);
            }}
          />
        </div>
      )}
      <div>{renderStep()}</div>
    </div>
  );
}
