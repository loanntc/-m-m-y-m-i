'use client';

import React, { createContext, useContext, useReducer, useCallback } from 'react';
import type { BookingState, ServiceType, SelectedAdditionalService, FingerDesign } from '@/types';
import { calculateTotalPrice } from '@/lib/utils';
import { isEligibleForAdvanceDiscount } from '@/lib/storage';

const INITIAL_STATE: BookingState = {
  currentStep: 0,
  designConfirmed: false,

  serviceType: null,

  selectedColorIds: [],
  primaryColorId: null,

  selectedDesignIds: [],
  designOrder: [],

  applyToAllFingers: true,
  fingerDesigns: [],

  selectedAdditionalServices: [],

  appointmentDate: null,
  appointmentTime: null,

  customerName: '',
  customerPhone: '',
  customerEmail: '',
  notes: '',

  paymentMethod: null,
  discountApplied: false,
  discountPercent: 5,

  basePrice: 0,
  additionalPrice: 0,
  totalPrice: 0,
  finalPrice: 0,

  bookingId: null,
  status: 'draft',
};

type BookingAction =
  | { type: 'SET_STEP'; step: number }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'SELECT_SERVICE'; serviceType: ServiceType }
  | { type: 'TOGGLE_COLOR'; colorId: string; maxColors: number }
  | { type: 'SET_PRIMARY_COLOR'; colorId: string }
  | { type: 'TOGGLE_DESIGN'; designId: string; maxDesigns: number }
  | { type: 'REORDER_DESIGNS'; designOrder: string[] }
  | { type: 'CONFIRM_DESIGN' }
  | { type: 'SET_APPLY_ALL_FINGERS'; applyAll: boolean }
  | { type: 'UPDATE_FINGER_DESIGN'; fingerDesign: FingerDesign }
  | { type: 'SET_ADDITIONAL_SERVICES'; services: SelectedAdditionalService[] }
  | { type: 'SET_APPOINTMENT'; date: string; time: string }
  | { type: 'SET_CUSTOMER_INFO'; name: string; phone: string; email: string; notes: string }
  | { type: 'SET_PAYMENT_METHOD'; method: 'now' | 'store' }
  | { type: 'SET_BOOKING_ID'; id: string }
  | { type: 'RESET' };

function recalcPrices(state: BookingState): BookingState {
  const prices = calculateTotalPrice(state);
  return { ...state, ...prices };
}

function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.step };

    case 'NEXT_STEP':
      return { ...state, currentStep: state.currentStep + 1 };

    case 'PREV_STEP':
      return { ...state, currentStep: Math.max(0, state.currentStep - 1) };

    case 'SELECT_SERVICE': {
      const next: BookingState = {
        ...INITIAL_STATE,
        currentStep: 1,
        serviceType: action.serviceType,
        status: 'draft',
      };
      return recalcPrices(next);
    }

    case 'TOGGLE_COLOR': {
      const { colorId, maxColors } = action;
      const current = state.selectedColorIds;
      let updated: string[];
      if (current.includes(colorId)) {
        updated = current.filter((c) => c !== colorId);
      } else if (current.length < maxColors) {
        updated = [...current, colorId];
      } else {
        // Replace the last one if at max
        updated = [...current.slice(0, maxColors - 1), colorId];
      }
      const primaryColorId = updated.includes(state.primaryColorId ?? '')
        ? state.primaryColorId
        : (updated[0] ?? null);
      return recalcPrices({ ...state, selectedColorIds: updated, primaryColorId });
    }

    case 'SET_PRIMARY_COLOR':
      return { ...state, primaryColorId: action.colorId };

    case 'TOGGLE_DESIGN': {
      const { designId, maxDesigns } = action;
      if (state.designConfirmed) return state; // locked
      const current = state.selectedDesignIds;
      let updated: string[];
      if (current.includes(designId)) {
        updated = current.filter((d) => d !== designId);
      } else if (current.length < maxDesigns) {
        updated = [...current, designId];
      } else {
        updated = [...current.slice(0, maxDesigns - 1), designId];
      }
      return {
        ...state,
        selectedDesignIds: updated,
        designOrder: updated,
      };
    }

    case 'REORDER_DESIGNS':
      if (state.designConfirmed) return state;
      return { ...state, designOrder: action.designOrder };

    case 'CONFIRM_DESIGN':
      return { ...state, designConfirmed: true };

    case 'SET_APPLY_ALL_FINGERS':
      return { ...state, applyToAllFingers: action.applyAll };

    case 'UPDATE_FINGER_DESIGN': {
      const existing = state.fingerDesigns.filter((f) => f.finger !== action.fingerDesign.finger);
      return { ...state, fingerDesigns: [...existing, action.fingerDesign] };
    }

    case 'SET_ADDITIONAL_SERVICES':
      return recalcPrices({ ...state, selectedAdditionalServices: action.services });

    case 'SET_APPOINTMENT':
      return { ...state, appointmentDate: action.date, appointmentTime: action.time };

    case 'SET_CUSTOMER_INFO':
      return {
        ...state,
        customerName: action.name,
        customerPhone: action.phone,
        customerEmail: action.email,
        notes: action.notes,
      };

    case 'SET_PAYMENT_METHOD': {
      const discountApplied = action.method === 'now' && isEligibleForAdvanceDiscount();
      const next = {
        ...state,
        paymentMethod: action.method,
        discountApplied,
        discountPercent: 5,
      };
      return recalcPrices(next);
    }

    case 'SET_BOOKING_ID':
      return { ...state, bookingId: action.id, status: 'confirmed' };

    case 'RESET':
      return { ...INITIAL_STATE };

    default:
      return state;
  }
}

interface BookingContextValue {
  state: BookingState;
  dispatch: React.Dispatch<BookingAction>;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, INITIAL_STATE);

  const nextStep = useCallback(() => dispatch({ type: 'NEXT_STEP' }), []);
  const prevStep = useCallback(() => dispatch({ type: 'PREV_STEP' }), []);
  const goToStep = useCallback((step: number) => dispatch({ type: 'SET_STEP', step }), []);

  return (
    <BookingContext.Provider value={{ state, dispatch, nextStep, prevStep, goToStep }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
