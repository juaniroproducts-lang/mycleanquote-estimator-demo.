import type {
  FrequencyKey,
  LastCleanKey,
  ServiceKey,
  SupportedLanguage,
} from "./lib/public-estimator-contract";

type FlowCopy = {
  powered: string;
  loading: string;
  unavailable: string;
  tryAgain: string;
  startTitle: string;
  startText: string;
  start: string;
  trustTime: string;
  trustPrivacy: string;
  trustClarity: string;
  howItWorks: string;
  howSteps: string[];
  noObligation: string;
  step: string;
  of: string;
  back: string;
  continue: string;
  serviceTitle: string;
  services: Record<ServiceKey, string>;
  serviceDetails: Record<ServiceKey, string>;
  whatIncludes: string;
  propertyTitle: string;
  sqft: string;
  sqftHelp: string;
  bedrooms: string;
  bathrooms: string;
  levels: string;
  pets: string;
  propertyWhy: string;
  propertyWhyText: string;
  customizeTitle: string;
  condition: string;
  conditionGuide: string;
  conditionLevels: string[];
  lastClean: string;
  lastCleanOptions: Record<LastCleanKey, string>;
  frequency: string;
  frequencies: Record<FrequencyKey, string>;
  addExtras: string;
  optional: string;
  selected: string;
  selectionSummary: string;
  contactTitle: string;
  contactText: string;
  requiredNote: string;
  name: string;
  email: string;
  phone: string;
  zip: string;
  zipHelp: string;
  date: string;
  dateHelp: string;
  notes: string;
  smsConsent: string;
  privacy: string;
  privacyText: string;
  privacyLink: string;
  termsLink: string;
  submit: string;
  submitting: string;
  resultTitle: string;
  resultNote: string;
  estimateLabel: string;
  summary: string;
  next: string;
  confirmationTitle: string;
  confirmationText: string;
  emailNotConfigured: string;
  emailQueued: string;
  smsNotRequested: string;
  smsNotConfigured: string;
  smsQueued: string;
  preferredPending: string;
  contactCompany: string;
  returnWebsite: string;
  createAnother: string;
  outside: string;
  invalid: string;
  network: string;
  conflict: string;
  unavailableNow: string;
  fieldErrors: Record<string, string>;
};

export const estimatorCopy: Record<SupportedLanguage, FlowCopy> = {
  en: {
    powered: "Powered by My CleanQuote AI",
    loading: "Loading your estimator…",
    unavailable: "This estimator is not available.",
    tryAgain: "Try again",
    startTitle: "Get your cleaning estimate in minutes",
    startText: "Answer a few simple questions and receive a clear estimate from this cleaning company.",
    start: "Start my estimate",
    trustTime: "About 2–3 minutes",
    trustPrivacy: "No real contact details needed",
    trustClarity: "A clear estimate",
    howItWorks: "How it works",
    howSteps: ["Choose your service", "Describe the property", "Receive your estimate"],
    noObligation: "Demo only. Use sample details to try the entire flow.",
    step: "Step",
    of: "of",
    back: "Back",
    continue: "Continue",
    serviceTitle: "What type of cleaning do you need?",
    services: {
      standard: "Standard cleaning",
      deep: "Deep cleaning",
      moveOut: "Move-in / move-out cleaning",
      turnover: "Airbnb turnover",
    },
    serviceDetails: {
      standard: "Routine cleaning for a regularly maintained home.",
      deep: "More detailed attention for buildup and overlooked areas.",
      moveOut: "A thorough clean for an empty or transitioning property.",
      turnover: "A guest-ready reset between Airbnb stays.",
    },
    whatIncludes: "What does this include?",
    propertyTitle: "Tell us about the property",
    sqft: "Square feet",
    sqftHelp: "Enter a whole number from 500 to 6,000.",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    levels: "Levels",
    pets: "Pets",
    propertyWhy: "Why do we ask this?",
    propertyWhyText: "These property details are part of the cleaning company's existing estimate calculation.",
    customizeTitle: "Customize your cleaning",
    condition: "Current condition",
    conditionGuide: "Choose the closest starting condition.",
    conditionLevels: ["Minimal", "Maintained", "Lived-in", "Needs attention", "Heavy buildup"],
    lastClean: "Last professional cleaning",
    lastCleanOptions: {
      recent: "Within the last month",
      oneToThree: "1–3 months ago",
      fourToSix: "4–6 months ago",
      overSix: "More than 6 months ago",
      never: "Never / not sure",
    },
    frequency: "Frequency",
    frequencies: {
      oneTime: "One time",
      weekly: "Weekly",
      biweekly: "Every 2 weeks",
      monthly: "Monthly",
    },
    addExtras: "Add extras",
    optional: "optional",
    selected: "selected",
    selectionSummary: "Your selection",
    contactTitle: "Where should we send your estimate?",
    contactText: "We’ll use your information to confirm we serve your area and deliver your estimate.",
    requiredNote: "Full name, email, phone, and ZIP are required.",
    name: "Full name",
    email: "Email",
    phone: "Phone",
    zip: "Service ZIP code",
    zipHelp: "ZIP confirms coverage. It does not change your price.",
    date: "Preferred date",
    dateHelp: "Optional; this does not confirm a booking.",
    notes: "Add a note",
    smsConsent: "I agree to receive one text from the cleaning company about this request. Message and data rates may apply.",
    privacy: "Privacy and terms",
    privacyText: "This demo calculates the estimate in your browser. It does not save or transmit your details.",
    privacyLink: "Privacy Policy",
    termsLink: "Terms",
    submit: "See my demo estimate",
    submitting: "Preparing your estimate…",
    resultTitle: "Your estimate is ready",
    resultNote: "Illustrative range only. No quote or booking was sent.",
    estimateLabel: "Estimated price",
    summary: "Request summary",
    next: "See what happens next",
    confirmationTitle: "Demo complete",
    confirmationText: "You finished the demo. No request was sent.",
    emailNotConfigured: "No confirmation email was sent.",
    emailQueued: "Your email confirmation is being prepared.",
    smsNotRequested: "No text was sent.",
    smsNotConfigured: "Demo: SMS consent simulated; no text was sent.",
    smsQueued: "No text was sent.",
    preferredPending: "Sample date only. No booking was made.",
    contactCompany: "Contact the company",
    returnWebsite: "Return to website",
    createAnother: "Create another estimate",
    outside: "This company does not currently serve that ZIP code.",
    invalid: "Please review the highlighted information.",
    network: "We could not complete the request. Your answers are still here—please try again.",
    conflict: "This request key was already used for different information. Start a new estimate to continue.",
    unavailableNow: "The estimate service is temporarily unavailable. Please try again shortly.",
    fieldErrors: {
      name: "Enter your full name.",
      email: "Enter a valid email address.",
      phone: "Enter a 10-digit US phone number.",
      zipCode: "Enter a five-digit ZIP code.",
      sqft: "Enter a whole number from 500 to 6,000.",
      preferredDate: "Enter a valid date.",
    },
  },
  es: {
    powered: "Creado con My CleanQuote AI",
    loading: "Cargando tu cotizador…",
    unavailable: "Este cotizador no está disponible.",
    tryAgain: "Intentar de nuevo",
    startTitle: "Obtén tu estimación de limpieza en minutos",
    startText: "Responde unas preguntas sencillas y recibe una estimación clara de esta empresa de limpieza.",
    start: "Comenzar mi estimación",
    trustTime: "Aproximadamente 2–3 minutos",
    trustPrivacy: "No necesitas datos de contacto reales",
    trustClarity: "Una estimación clara",
    howItWorks: "Cómo funciona",
    howSteps: ["Elige tu servicio", "Describe la propiedad", "Recibe tu estimación"],
    noObligation: "Solo demostración. Usa datos ficticios para probar todo el recorrido.",
    step: "Paso",
    of: "de",
    back: "Atrás",
    continue: "Continuar",
    serviceTitle: "¿Qué tipo de limpieza necesitas?",
    services: {
      standard: "Limpieza estándar",
      deep: "Limpieza profunda",
      moveOut: "Limpieza de entrada / salida",
      turnover: "Turnover de Airbnb",
    },
    serviceDetails: {
      standard: "Limpieza rutinaria para un hogar con mantenimiento regular.",
      deep: "Atención más detallada para acumulación y áreas olvidadas.",
      moveOut: "Limpieza completa para una propiedad vacía o en transición.",
      turnover: "Preparación para huéspedes entre estancias de Airbnb.",
    },
    whatIncludes: "¿Qué incluye?",
    propertyTitle: "Cuéntanos sobre la propiedad",
    sqft: "Pies cuadrados",
    sqftHelp: "Ingresa un número entero entre 500 y 6,000.",
    bedrooms: "Recámaras",
    bathrooms: "Baños",
    levels: "Niveles",
    pets: "Mascotas",
    propertyWhy: "¿Por qué preguntamos esto?",
    propertyWhyText: "Estos datos forman parte del cálculo actual de la empresa de limpieza.",
    customizeTitle: "Personaliza tu limpieza",
    condition: "Condición actual",
    conditionGuide: "Elige la condición inicial más cercana.",
    conditionLevels: ["Mínima", "Mantenida", "Habitada", "Requiere atención", "Acumulación fuerte"],
    lastClean: "Última limpieza profesional",
    lastCleanOptions: {
      recent: "Durante el último mes",
      oneToThree: "Hace 1–3 meses",
      fourToSix: "Hace 4–6 meses",
      overSix: "Hace más de 6 meses",
      never: "Nunca / no estoy seguro",
    },
    frequency: "Frecuencia",
    frequencies: {
      oneTime: "Una vez",
      weekly: "Semanal",
      biweekly: "Cada 2 semanas",
      monthly: "Mensual",
    },
    addExtras: "Agregar extras",
    optional: "opcional",
    selected: "seleccionados",
    selectionSummary: "Tu selección",
    contactTitle: "¿Dónde te enviamos la estimación?",
    contactText: "Usaremos tus datos para verificar que atendemos tu zona y entregarte tu estimación.",
    requiredNote: "Nombre completo, email, teléfono y ZIP son obligatorios.",
    name: "Nombre completo",
    email: "Email",
    phone: "Teléfono",
    zip: "Código ZIP del servicio",
    zipHelp: "El ZIP confirma cobertura. No cambia tu precio.",
    date: "Fecha preferida",
    dateHelp: "Opcional; esto no confirma una reserva.",
    notes: "Agregar una nota",
    smsConsent: "Acepto recibir un mensaje de texto de la empresa de limpieza sobre esta solicitud. Pueden aplicar tarifas.",
    privacy: "Privacidad y términos",
    privacyText: "La demo calcula el resultado en tu navegador. No guarda ni envía tus datos.",
    privacyLink: "Política de privacidad",
    termsLink: "Términos",
    submit: "Ver mi estimación de prueba",
    submitting: "Preparando tu estimación…",
    resultTitle: "Tu estimación está lista",
    resultNote: "Rango de ejemplo. No se envió una cotización ni se hizo una reserva.",
    estimateLabel: "Precio estimado",
    summary: "Resumen de la solicitud",
    next: "Ver qué sigue",
    confirmationTitle: "Demostración completada",
    confirmationText: "Terminaste la demostración. No se envió ninguna solicitud.",
    emailNotConfigured: "No se envió un correo de confirmación.",
    emailQueued: "Tu confirmación por email se está preparando.",
    smsNotRequested: "No se envió ningún mensaje.",
    smsNotConfigured: "Demo: consentimiento SMS simulado; no se envió ningún mensaje.",
    smsQueued: "No se envió un mensaje de confirmación.",
    preferredPending: "Fecha de ejemplo. No se hizo ninguna reserva.",
    contactCompany: "Contactar a la empresa",
    returnWebsite: "Volver al sitio",
    createAnother: "Crear otra estimación",
    outside: "Esta empresa no atiende actualmente ese código ZIP.",
    invalid: "Revisa la información marcada.",
    network: "No pudimos completar la solicitud. Tus respuestas siguen aquí; intenta de nuevo.",
    conflict: "Esta clave ya se usó con información diferente. Inicia una nueva estimación para continuar.",
    unavailableNow: "El servicio de estimación no está disponible por el momento. Intenta de nuevo en unos minutos.",
    fieldErrors: {
      name: "Escribe tu nombre completo.",
      email: "Escribe un email válido.",
      phone: "Escribe un teléfono de 10 dígitos de Estados Unidos.",
      zipCode: "Escribe un código ZIP de cinco dígitos.",
      sqft: "Escribe un número entero entre 500 y 6,000.",
      preferredDate: "Escribe una fecha válida.",
    },
  },
};
