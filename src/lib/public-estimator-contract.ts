export type SupportedLanguage = "en" | "es";
export type ServiceKey = "standard" | "deep" | "moveOut" | "turnover";
export type FrequencyKey = "oneTime" | "weekly" | "biweekly" | "monthly";
export type LastCleanKey =
  | "recent"
  | "oneToThree"
  | "fourToSix"
  | "overSix"
  | "never";

export const SERVICE_KEYS: readonly ServiceKey[] = [
  "standard",
  "deep",
  "moveOut",
  "turnover",
];

export const FREQUENCY_KEYS: readonly FrequencyKey[] = [
  "oneTime",
  "weekly",
  "biweekly",
  "monthly",
];

export const LAST_CLEAN_KEYS: readonly LastCleanKey[] = [
  "recent",
  "oneToThree",
  "fourToSix",
  "overSix",
  "never",
];

export type PublicEstimator = {
  slug: string;
  business: {
    name: string;
    email: string;
    phone: string;
    website: string;
  };
  languages: SupportedLanguage[];
  serviceArea: {
    city: string;
    state: string;
  };
  services: ServiceKey[];
  addOns: Array<{
    id: string;
    nameEn: string;
    nameEs: string;
  }>;
  branding: {
    primaryColor: string;
    accentColor: string;
    welcomeEn: string;
    welcomeEs: string;
  };
};

export type PublicEstimateInput = {
  service: ServiceKey;
  sqft: number;
  bedrooms: number;
  bathrooms: number;
  levels: number;
  pets: number;
  conditionLevel: number;
  lastProfessionalClean: LastCleanKey;
  frequency: FrequencyKey;
  addOnIds: string[];
};

export type PublicQuoteRequest = {
  estimatorSlug: string;
  language: SupportedLanguage;
  customer: {
    name: string;
    email: string;
    phone: string;
    zipCode: string;
    preferredDate: string;
    notes: string;
    smsConsent: boolean;
  };
  estimateInput: PublicEstimateInput;
};

export type PublicQuoteResponse = {
  quote: {
    id: string;
    status: "new";
    createdAt: string;
    replayed: boolean;
    estimate: {
      currency: "USD";
      low: number;
      high: number;
    };
  };
  confirmation: {
    companyName: string;
    companyEmail: string;
    companyPhone: string;
    companyWebsite: string;
    maskedEmail: string;
    preferredDate: string;
    emailStatus: "queued" | "not_configured";
    smsStatus: "queued" | "not_requested" | "not_configured";
  };
};

export type PublicErrorCode =
  | "INVALID_JSON"
  | "INVALID_REQUEST"
  | "FORBIDDEN_FIELD"
  | "ESTIMATOR_NOT_FOUND"
  | "IDEMPOTENCY_CONFLICT"
  | "OUTSIDE_SERVICE_AREA"
  | "RATE_LIMITED"
  | "REQUEST_FAILED"
  | "SERVICE_UNAVAILABLE";

export type PublicErrorEnvelope = {
  error: {
    code: PublicErrorCode;
    retryable: boolean;
    fieldErrors?: Record<string, string>;
  };
};
