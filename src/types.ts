export interface PlateSize {
  id: string;
  name: string;
  sizeInch: number;
  description: string;
  recommendedFor: string[];
  imagePlaceholderColor: string;
  features: string[];
}

export interface PackingOption {
  quantity: number;
  description: string;
  isBestValue?: boolean;
}

export interface EcoInquiry {
  eventType: string;
  guestCount: number;
  durationHours: number;
  mealType: 'light' | 'moderate' | 'heavy-buffet' | 'full-course';
  additionalNotes?: string;
}

export interface EcoPlanResponse {
  totalPlatesNeeded: number;
  sizeBreakdown: {
    size: string;
    inch: number;
    count: number;
    purpose: string;
  }[];
  packageRecommendation: {
    packageName: string;
    boxCount: number;
    estimatedCostFeedback: string;
  }[];
  environmentalImpact: {
    co2SavedKg: number;
    plasticAvoidedGrams: number;
    waterSavedLiters: number;
    narrative: string;
  };
  sustainabilityGuide: string[];
  proTips: string[];
}
