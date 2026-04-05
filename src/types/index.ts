export type Language = 'en' | 'vi';

export type ServiceType = 'simple' | 'simple_design' | 'full_design';

export type DesignCategory = 'ombre' | 'french' | 'cat_eye' | 'charm' | 'sticker' | 'drawing';

export type ColorCategory = 'nude' | 'pink' | 'red' | 'cool' | 'neutral' | 'special';

export type AdditionalServiceId =
  | 'cat_eye_upgrade'
  | 'ombre_upgrade'
  | 'drawing_simple'
  | 'drawing_complex'
  | 'design_3d_simple'
  | 'design_3d_complex'
  | 'nail_extension'
  | 'nail_repair'
  | 'hand_massage'
  | 'hand_scrub'
  | 'paraffin_wax'
  | 'nail_shaping'
  | 'cuticle_care'
  | 'nail_stamping'
  | 'foil_effect'
  | 'chrome_powder';

export interface NailColor {
  id: string;
  name: string;
  nameVi: string;
  hex: string;
  category: ColorCategory;
}

export interface NailDesign {
  id: string;
  name: string;
  nameVi: string;
  category: DesignCategory;
  description: string;
  descriptionVi: string;
  gradientCss: string; // CSS gradient or solid color for preview
  accentColor?: string;
}

export interface ServicePackage {
  id: ServiceType;
  name: string;
  nameVi: string;
  price: number;
  description: string;
  descriptionVi: string;
  includes: string[];
  includesVi: string[];
  maxColors: number;
  maxDesigns: number;
  hasHandCare: boolean;
  popular?: boolean;
  gradientCss: string;
}

export interface AdditionalService {
  id: AdditionalServiceId;
  name: string;
  nameVi: string;
  description: string;
  descriptionVi: string;
  priceMin: number;
  priceMax: number;
  unit: 'per_finger' | 'per_session' | 'per_nail';
  unitLabel: string;
  unitLabelVi: string;
  category: 'design_upgrade' | 'care';
}

export interface FingerDesign {
  finger: number; // 0=left thumb ... 4=left pinky, 5=right thumb ... 9=right pinky
  colorId: string;
  designIds: string[];
}

export interface SelectedAdditionalService {
  serviceId: AdditionalServiceId;
  applyToAll: boolean;
  selectedFingers: number[];
  estimatedCost: number;
}

export interface BookingState {
  currentStep: number;
  designConfirmed: boolean;

  serviceType: ServiceType | null;

  selectedColorIds: string[];
  primaryColorId: string | null;

  selectedDesignIds: string[];
  designOrder: string[]; // ordered list of design IDs (can be reordered before confirm)

  applyToAllFingers: boolean;
  fingerDesigns: FingerDesign[];

  selectedAdditionalServices: SelectedAdditionalService[];

  appointmentDate: string | null;
  appointmentTime: string | null;

  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes: string;

  paymentMethod: 'now' | 'store' | null;
  discountApplied: boolean;
  discountPercent: number;

  basePrice: number;
  additionalPrice: number;
  totalPrice: number;
  finalPrice: number;

  bookingId: string | null;
  status: 'draft' | 'confirmed' | 'paid' | 'completed';
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceType: ServiceType;
  selectedColorIds: string[];
  selectedDesignIds: string[];
  selectedAdditionalServices: SelectedAdditionalService[];
  appointmentDate: string;
  appointmentTime: string;
  paymentMethod: 'now' | 'store';
  discountApplied: boolean;
  discountPercent: number;
  totalPrice: number;
  finalPrice: number;
  status: 'pending' | 'confirmed' | 'paid' | 'completed' | 'cancelled';
  notes: string;
  transferReference?: string;
}

export interface DisabledSlot {
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM, if undefined then entire day is disabled
}
