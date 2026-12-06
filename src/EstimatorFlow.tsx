"use client";

import React, {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import type {
  FrequencyKey,
  LastCleanKey,
  PublicEstimator,
  PublicQuoteResponse,
  ServiceKey,
  SupportedLanguage,
} from "./lib/public-estimator-contract";
import { DEMO, demoQuote } from "./demo-data";
import { estimatorCopy } from "./estimator-copy";

type FlowScreen = "landing" | 1 | 2 | 3 | 4 | "result" | "confirmation";

type CustomerFields = {
  name: string;
  email: string;
  phone: string;
  zipCode: string;
  preferredDate: string;
  notes: string;
  smsConsent: boolean;
};

const initialCustomer: CustomerFields = {
  name: "",
  email: "",
  phone: "",
  zipCode: "",
  preferredDate: "",
  notes: "",
  smsConsent: false,
};

const lastCleanKeys: LastCleanKey[] = [
  "recent",
  "oneToThree",
  "fourToSix",
  "overSix",
  "never",
];
const frequencyKeys: FrequencyKey[] = ["oneTime", "weekly", "biweekly", "monthly"];

const celebrationPieces = Array.from({ length: 42 }, (_, index) => ({
  color: ["#a8f23d", "#ffcc29", "#ff4d6d", "#32c8d9", "#6c4cf1", "#070907"][index % 6],
  delay: `${(index % 12) * 0.075}s`,
  drift: `${((index * 37) % 140) - 70}px`,
  left: `${2 + ((index * 23) % 96)}%`,
  rotation: `${(index * 47) % 360}deg`,
  size: `${7 + (index % 4) * 2}px`,
}));

const celebrationBalloons = [
  { color: "#a8f23d", delay: ".05s", left: "7%", size: "48px" },
  { color: "#ffcc29", delay: ".35s", left: "20%", size: "38px" },
  { color: "#ff4d6d", delay: ".18s", left: "76%", size: "44px" },
  { color: "#32c8d9", delay: ".48s", left: "89%", size: "52px" },
];

function formatEstimate(low: number, high: number, language: SupportedLanguage) {
  const formatter = new Intl.NumberFormat(language === "es" ? "es-US" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  return low === high
    ? formatter.format(low)
    : `${formatter.format(low)}–${formatter.format(high)}`;
}

export default function EstimatorFlow() {
  const estimator = DEMO;
  const [language, setLanguage] = useState<SupportedLanguage>("en");
  const [screen, setScreen] = useState<FlowScreen>("landing");
  const [service, setService] = useState<ServiceKey>("standard");
  const [sqft, setSqft] = useState(1800);
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [levels, setLevels] = useState(1);
  const [pets, setPets] = useState(0);
  const [conditionLevel, setConditionLevel] = useState(2);
  const [lastProfessionalClean, setLastProfessionalClean] = useState<LastCleanKey>("oneToThree");
  const [frequency, setFrequency] = useState<FrequencyKey>("oneTime");
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [customer, setCustomer] = useState<CustomerFields>(initialCustomer);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const submitting = false;
  const [quoteResult, setQuoteResult] = useState<PublicQuoteResponse | null>(null);
  const t = estimatorCopy[language];
  const es = language === "es";
  const displayBusinessName = es ? "Tu Empresa de Limpieza" : "Your Cleaning Company";
  // Demo only: preserve transitions without recording or transmitting events.
  const track = (..._ignored: unknown[]) => undefined;

  useEffect(() => { document.documentElement.lang = language; }, [language]);

  const style = useMemo(() => ({
    "--cq-primary": estimator?.branding.primaryColor ?? "#2563eb",
    "--cq-accent": estimator?.branding.accentColor ?? "#0f8f83",
  }) as CSSProperties, [estimator]);

  const selection = useMemo(() => ({
    service,
    sqft,
    bedrooms,
    bathrooms,
    levels,
    pets,
    conditionLevel,
    lastProfessionalClean,
    frequency,
    addOnIds,
  }), [service, sqft, bedrooms, bathrooms, levels, pets, conditionLevel, lastProfessionalClean, frequency, addOnIds]);

  const changeLanguage = (next: SupportedLanguage) => {
    if (next === language || !estimator?.languages.includes(next)) return;
    track("language_changed", typeof screen === "number" ? screen : undefined, {
      from: language,
      to: next,
    });
    setLanguage(next);
  };

  const goToStep = (step: 1 | 2 | 3 | 4) => {
    setScreen(step);
    setSubmitError("");
    setFieldErrors({});
    track("step_viewed", step, { step });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const start = () => {
    track("estimate_started");
    goToStep(1);
  };

  const back = () => {
    if (typeof screen !== "number") return;
    if (screen === 1) setScreen("landing");
    else goToStep((screen - 1) as 1 | 2 | 3);
  };

  const continueFrom = (step: 1 | 2 | 3) => {
    if (step === 1 && !/^\d{5}$/.test(customer.zipCode.trim())) {
      setFieldErrors({ zipCode: t.fieldErrors.zipCode });
      track("validation_failed", 1, { step: 1, fieldCode: "zipCode", errorCode: "INVALID" });
      focusField("cq-zipCode");
      return;
    }
    if (step === 2 && (!Number.isInteger(sqft) || sqft < 500 || sqft > 6000)) {
      setFieldErrors({ sqft: t.fieldErrors.sqft });
      track("validation_failed", 2, { step: 2, fieldCode: "sqft", errorCode: "OUT_OF_RANGE" });
      focusField("cq-sqft");
      return;
    }
    setFieldErrors({});
    track("step_completed", step, { step, ...(step === 1 ? { service } : {}) });
    goToStep((step + 1) as 2 | 3 | 4);
  };

  const validateCustomer = () => {
    const errors: Record<string, string> = {};
    if (customer.name.trim().length < 2) errors.name = t.fieldErrors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) errors.email = t.fieldErrors.email;
    const phoneDigits = customer.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
    if (phoneDigits.length !== 10) errors.phone = t.fieldErrors.phone;
    if (!/^\d{5}$/.test(customer.zipCode.trim())) errors.zipCode = t.fieldErrors.zipCode;
    if (customer.preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(customer.preferredDate)) {
      errors.preferredDate = t.fieldErrors.preferredDate;
    }
    return errors;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const errors = validateCustomer();
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      setSubmitError(t.invalid);
      const first = Object.keys(errors)[0];
      track("validation_failed", 4, { step: 4, fieldCode: first, errorCode: "INVALID" });
      focusField(`cq-${first}`);
      return;
    }

    setSubmitError("");
    setFieldErrors({});
    setQuoteResult(demoQuote(selection, customer.preferredDate, customer.smsConsent));
    setCustomer((current) => ({ ...current, name: "", email: "", phone: "", notes: "" }));
    setScreen("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setScreen("landing");
    setSqft(1800);
    setBedrooms(3);
    setBathrooms(2);
    setLevels(1);
    setPets(0);
    setConditionLevel(2);
    setLastProfessionalClean("oneToThree");
    setFrequency("oneTime");
    setAddOnIds([]);
    setCustomer(initialCustomer);
    setQuoteResult(null);
    setSubmitError("");
    setFieldErrors({});
    if (estimator) setService(estimator.services[0] ?? "standard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="cq-flow" style={style}>
      {screen === "result" && quoteResult && <QuoteCelebration />}
      <EstimatorHeader
        estimator={estimator}
        businessName={displayBusinessName}
        language={language}
        onLanguage={changeLanguage}
        powered={t.powered}
        showBack={typeof screen === "number"}
        backLabel={t.back}
        onBack={back}
      />

      <p className="cq-demo-banner" role="note">{es
        ? "DEMO · Precios ficticios. No se envían solicitudes, correos ni mensajes."
        : "DEMO · Fictional pricing. No requests, emails or texts are sent."}</p>

      {screen === "landing" && (
        <section className="cq-landing cq-card">
          <div className="cq-landing-main">
            <p className="cq-kicker">{estimator.serviceArea.city}{estimator.serviceArea.state ? `, ${estimator.serviceArea.state}` : ""}</p>
            <h1>{language === "en" ? estimator.branding.welcomeEn : estimator.branding.welcomeEs}</h1>
            <p className="cq-lead">{t.startText}</p>
            <button type="button" className="cq-button cq-button-primary" onClick={start}>
              {t.start}<span aria-hidden="true">→</span>
            </button>
            <p className="cq-privacy-line">{t.noObligation}</p>
          </div>
          <aside className="cq-landing-aside" aria-label={t.howItWorks}>
            <h2>{t.howItWorks}</h2>
            <ol>
              {t.howSteps.map((item, index) => <li key={item}><span>{index + 1}</span>{item}</li>)}
            </ol>
            <ul className="cq-trust-list">
              <li>{t.trustTime}</li>
              <li>{t.trustPrivacy}</li>
              <li>{t.trustClarity}</li>
            </ul>
          </aside>
        </section>
      )}

      {typeof screen === "number" && (
        <section className="cq-step-shell">
          <StepProgress step={screen} stepLabel={t.step} ofLabel={t.of} />

          {screen === 1 && (
            <StepCard title={t.serviceTitle}>
              <div className={`cq-coverage-panel ${customer.zipCode.length === 5 ? "is-ready" : ""}`}>
                <div className="cq-map-art" aria-hidden="true"><i /><i /><i /><span>⌖</span></div>
                <div className="cq-coverage-copy">
                  <span>{language === "en" ? "FIRST, CHECK YOUR AREA" : "PRIMERO, REVISA TU ZONA"}</span>
                  <strong>{language === "en" ? "Where is the cleaning?" : "¿Dónde será la limpieza?"}</strong>
                  <small>{language === "en" ? "Enter the ZIP code for the service address." : "Ingresa el código ZIP de la dirección del servicio."}</small>
                  <label className="cq-zip-search" htmlFor="cq-zipCode">
                    <span aria-hidden="true">⌖</span>
                    <input
                      id="cq-zipCode"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      maxLength={5}
                      placeholder="80126"
                      value={customer.zipCode}
                      aria-invalid={Boolean(fieldErrors.zipCode)}
                      onChange={(event) => setCustomer((current) => ({ ...current, zipCode: event.target.value.replace(/\D/g, "").slice(0, 5) }))}
                    />
                    <b aria-hidden="true">{customer.zipCode.length === 5 ? "✓" : ""}</b>
                  </label>
                  {fieldErrors.zipCode && <em className="cq-inline-error">{fieldErrors.zipCode}</em>}
                  {customer.zipCode.length === 5 && <p className="cq-area-status"><span>✓</span>{language === "en" ? "ZIP accepted for this demo. No coverage check was made." : "ZIP aceptado para la demo. No se consultó la cobertura."}</p>}
                </div>
              </div>
              <div className="cq-step-question">
                <span>{language === "en" ? "NOW CHOOSE A SERVICE" : "AHORA ELIGE UN SERVICIO"}</span>
                <p>{language === "en" ? "Pick the option that best matches this visit." : "Elige la opción que mejor describe esta visita."}</p>
              </div>
              <div className="cq-service-grid" role="radiogroup" aria-label={t.serviceTitle}>
                {estimator.services.map((key) => (
                  <div className={`cq-service-option ${service === key ? "is-selected" : ""}`} key={key}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={service === key}
                      onClick={() => {
                        setService(key);
                        track("service_selected", 1, { service: key });
                      }}
                    >
                      <span className={`cq-service-glyph cq-service-glyph-${key}`} aria-hidden="true">{key === "standard" ? "✦" : key === "deep" ? "◫" : key === "turnover" ? "⌂" : "↗"}</span>
                      <span className="cq-service-label"><strong>{t.services[key]}</strong><small>{t.serviceDetails[key]}</small></span>
                      <span className="cq-choice-indicator" aria-hidden="true">{service === key ? "✓" : ""}</span>
                    </button>
                  </div>
                ))}
              </div>
              <StepActions back={t.back} next={t.continue} onBack={back} onNext={() => continueFrom(1)} />
            </StepCard>
          )}

          {screen === 2 && (
            <StepCard title={t.propertyTitle}>
              <div className="cq-property-grid">
                <Field label={t.sqft} htmlFor="cq-sqft" error={fieldErrors.sqft} className="cq-field-wide">
                  <div className="cq-sqft-control">
                    <span className="cq-home-glyph" aria-hidden="true">⌂</span>
                    <input id="cq-sqft" type="range" min={500} max={6000} step={100} value={sqft} aria-invalid={Boolean(fieldErrors.sqft)} aria-describedby="cq-sqft-help" onChange={(event) => setSqft(Number(event.target.value))} />
                    <label><input type="number" inputMode="numeric" min={500} max={6000} step={1} value={sqft} aria-label={t.sqft} onChange={(event) => setSqft(Number(event.target.value))} /><b>ft²</b></label>
                  </div>
                  <small id="cq-sqft-help">{t.sqftHelp}</small>
                </Field>
                <Counter label={t.bedrooms} value={bedrooms} onChange={setBedrooms} minimum={0} maximum={15} />
                <Counter label={t.bathrooms} value={bathrooms} onChange={setBathrooms} minimum={0} maximum={15} />
                <Counter label={t.levels} value={levels} onChange={setLevels} minimum={1} maximum={10} />
                <Counter label={t.pets} value={pets} onChange={setPets} minimum={0} maximum={10} />
              </div>
              <details className="cq-help"><summary>{t.propertyWhy}</summary><p>{t.propertyWhyText}</p></details>
              <StepActions back={t.back} next={t.continue} onBack={back} onNext={() => continueFrom(2)} />
            </StepCard>
          )}

          {screen === 3 && (
            <StepCard title={t.customizeTitle} side={<SelectionSummary estimator={estimator} language={language} selection={selection} />}>
              <fieldset className="cq-fieldset">
                <legend>{t.condition}</legend>
                <p>{t.conditionGuide}</p>
                <div className="cq-condition-grid">
                  {t.conditionLevels.map((label, index) => {
                    const value = index + 1;
                    return (
                      <button
                        type="button"
                        className={conditionLevel === value ? "is-selected" : ""}
                        aria-pressed={conditionLevel === value}
                        key={label}
                        onClick={() => setConditionLevel(value)}
                      >
                        <span>{value}</span><small>{label}</small>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <Field label={t.lastClean} htmlFor="cq-last-clean">
                <select id="cq-last-clean" value={lastProfessionalClean} onChange={(event) => setLastProfessionalClean(event.target.value as LastCleanKey)}>
                  {lastCleanKeys.map((key) => <option value={key} key={key}>{t.lastCleanOptions[key]}</option>)}
                </select>
              </Field>
              <fieldset className="cq-fieldset">
                <legend>{t.frequency}</legend>
                <div className="cq-frequency-grid">
                  {frequencyKeys.map((key) => (
                    <button type="button" className={frequency === key ? "is-selected" : ""} aria-pressed={frequency === key} key={key} onClick={() => setFrequency(key)}>
                      {t.frequencies[key]}
                    </button>
                  ))}
                </div>
              </fieldset>
              {estimator.addOns.length > 0 && (
                <section className="cq-addons">
                  <div className="cq-addons-heading"><strong>{t.addExtras}</strong><small>({t.optional}) · {addOnIds.length} {t.selected}</small></div>
                  <div className="cq-addon-grid">
                    {estimator.addOns.map((addOn) => {
                      const selected = addOnIds.includes(addOn.id);
                      return (
                        <button
                          type="button"
                          className={selected ? "is-selected" : ""}
                          aria-pressed={selected}
                          key={addOn.id}
                          onClick={() => {
                            setAddOnIds((current) => selected ? current.filter((id) => id !== addOn.id) : [...current, addOn.id]);
                            track("addon_toggled", 3, { step: 3, service, addonId: addOn.id, selected: !selected });
                          }}
                        >
                          <span aria-hidden="true">{selected ? "✓" : "+"}</span>
                          {language === "en" ? addOn.nameEn : addOn.nameEs}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
              <StepActions back={t.back} next={t.continue} onBack={back} onNext={() => continueFrom(3)} />
            </StepCard>
          )}

          {screen === 4 && (
            <StepCard title={t.contactTitle} side={<SelectionSummary estimator={estimator} language={language} selection={selection} />}>
              <p className="cq-contact-intro">{t.contactText}</p>
              <button type="button" className="cq-button cq-button-secondary cq-demo-fill"
                onClick={() => setCustomer(current => ({ ...current, name: "Alex Demo", email: "alex@example.invalid", phone: "2025550100" }))}>
                {es ? "Usar datos ficticios" : "Use sample details"}
              </button>
              <p className="cq-required-note">{t.requiredNote}</p>
              <form className="cq-contact-form" onSubmit={submit} noValidate>
                <Field label={t.name} htmlFor="cq-name" error={fieldErrors.name} required>
                  <input id="cq-name" autoComplete="off" value={customer.name} aria-invalid={Boolean(fieldErrors.name)} onChange={(event) => setCustomer((current) => ({ ...current, name: event.target.value }))} />
                </Field>
                <Field label={t.email} htmlFor="cq-email" error={fieldErrors.email} required>
                  <input id="cq-email" type="email" inputMode="email" autoComplete="off" value={customer.email} aria-invalid={Boolean(fieldErrors.email)} onChange={(event) => setCustomer((current) => ({ ...current, email: event.target.value }))} />
                </Field>
                <Field label={t.phone} htmlFor="cq-phone" error={fieldErrors.phone} required>
                  <input id="cq-phone" type="tel" inputMode="tel" autoComplete="off" value={customer.phone} aria-invalid={Boolean(fieldErrors.phone)} onChange={(event) => setCustomer((current) => ({ ...current, phone: event.target.value }))} />
                </Field>
                <Field label={`${t.date} (${t.optional})`} htmlFor="cq-preferredDate" error={fieldErrors.preferredDate}>
                  <input id="cq-preferredDate" type="date" value={customer.preferredDate} aria-invalid={Boolean(fieldErrors.preferredDate)} onChange={(event) => setCustomer((current) => ({ ...current, preferredDate: event.target.value }))} />
                  <small>{t.dateHelp}</small>
                </Field>
                <details className="cq-notes">
                  <summary>{t.notes} ({t.optional})</summary>
                  <Field label={t.notes} htmlFor="cq-notes">
                    <textarea id="cq-notes" rows={4} maxLength={1000} value={customer.notes} onChange={(event) => setCustomer((current) => ({ ...current, notes: event.target.value }))} />
                  </Field>
                </details>
                <label className="cq-consent">
                  <input type="checkbox" checked={customer.smsConsent} onChange={(event) => setCustomer((current) => ({ ...current, smsConsent: event.target.checked }))} />
                  <span>{es ? "Simular consentimiento para SMS (opcional). Esta demo no envía mensajes." : "Simulate SMS consent (optional). This demo sends no texts."}</span>
                </label>
                <details className="cq-help"><summary>{t.privacy}</summary><p>{t.privacyText}</p></details>
                {submitError && <div className="cq-submit-error" role="alert">{submitError}</div>}
                <div className="cq-step-actions">
                  <button type="button" className="cq-button cq-button-secondary" onClick={back}>{t.back}</button>
                  <button type="submit" className="cq-button cq-button-primary" disabled={submitting} aria-describedby="cq-submit-help">
                    {submitting ? t.submitting : t.submit}<span aria-hidden="true">→</span>
                  </button>
                </div>
                <span className="cq-visually-hidden" id="cq-submit-help" aria-live="polite">
                  {submitting ? t.submitting : t.requiredNote}
                </span>
              </form>
            </StepCard>
          )}
        </section>
      )}

      {screen === "result" && quoteResult && (
        <section className="cq-result-layout cq-card">
          <div className="cq-result-price">
            <span className="cq-success-mark" aria-hidden="true">✓</span>
            <p className="cq-kicker">{t.resultTitle}</p>
            <h1>{formatEstimate(quoteResult.quote.estimate.low, quoteResult.quote.estimate.high, language)}</h1>
            <p>{t.resultNote}</p>
            <button type="button" className="cq-button cq-button-primary" onClick={() => {
              setScreen("confirmation");
              track("confirmation_viewed", undefined, {
                emailStatus: quoteResult.confirmation.emailStatus,
                smsStatus: quoteResult.confirmation.smsStatus,
              });
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}>{t.next}<span aria-hidden="true">→</span></button>
          </div>
          <SelectionSummary estimator={estimator} language={language} selection={selection} customer={customer} expanded />
        </section>
      )}

      {screen === "confirmation" && quoteResult && (
        <section className="cq-confirmation cq-card">
          <span className="cq-success-mark" aria-hidden="true">✓</span>
          <h1>{t.confirmationTitle}</h1>
          <p>{t.confirmationText}</p>
          <div className="cq-confirmation-list">
            <p><strong>{quoteResult.confirmation.maskedEmail}</strong><span>{quoteResult.confirmation.emailStatus === "queued" ? t.emailQueued : t.emailNotConfigured}</span></p>
            <p><strong>{quoteResult.confirmation.smsStatus === "queued" ? t.smsQueued : quoteResult.confirmation.smsStatus === "not_requested" ? t.smsNotRequested : t.smsNotConfigured}</strong></p>
            {quoteResult.confirmation.preferredDate && <p><strong>{quoteResult.confirmation.preferredDate}</strong><span>{t.preferredPending}</span></p>}
          </div>
          <div className="cq-confirmation-actions">
            <button type="button" className="cq-button cq-button-secondary" onClick={reset}>{t.createAnother}</button>
          </div>
        </section>
      )}
    </main>
  );
}

function QuoteCelebration() {
  return (
    <div className="cq-celebration" aria-hidden="true">
      <div className="cq-confetti">
        {celebrationPieces.map((piece, index) => (
          <i
            key={index}
            style={{
              "--cq-confetti-color": piece.color,
              "--cq-confetti-delay": piece.delay,
              "--cq-confetti-drift": piece.drift,
              "--cq-confetti-left": piece.left,
              "--cq-confetti-rotation": piece.rotation,
              "--cq-confetti-size": piece.size,
            } as CSSProperties}
          />
        ))}
      </div>
      <div className="cq-balloons">
        {celebrationBalloons.map((balloon, index) => (
          <i
            key={index}
            style={{
              "--cq-balloon-color": balloon.color,
              "--cq-balloon-delay": balloon.delay,
              "--cq-balloon-left": balloon.left,
              "--cq-balloon-size": balloon.size,
            } as CSSProperties}
          ><span /></i>
        ))}
      </div>
    </div>
  );
}

function focusField(id: string) {
  window.setTimeout(() => document.getElementById(id)?.focus(), 0);
}

function EstimatorHeader({
  estimator,
  businessName,
  language,
  onLanguage,
  powered,
  showBack,
  backLabel,
  onBack,
}: {
  estimator: PublicEstimator;
  businessName: string;
  language: SupportedLanguage;
  onLanguage: (language: SupportedLanguage) => void;
  powered: string;
  showBack: boolean;
  backLabel: string;
  onBack: () => void;
}) {
  return (
    <header className="cq-header">
      <div className="cq-header-inner">
        {showBack ? <button type="button" className="cq-back" onClick={onBack} aria-label={backLabel}>←</button> : <span className="cq-header-spacer" />}
        <div className="cq-company-brand">
          <span aria-hidden="true">{businessName.charAt(0).toUpperCase() || "C"}</span>
          <div><strong>{businessName}</strong><small>{estimator.serviceArea.city}{estimator.serviceArea.state ? `, ${estimator.serviceArea.state}` : ""}</small></div>
        </div>
        <div className="cq-header-actions">
          {estimator.languages.length > 1 && (
            <div className="cq-language" aria-label="Language / Idioma">
              <button type="button" className={language === "en" ? "is-active" : ""} onClick={() => onLanguage("en")} aria-pressed={language === "en"}>EN</button>
              <span aria-hidden="true">|</span>
              <button type="button" className={language === "es" ? "is-active" : ""} onClick={() => onLanguage("es")} aria-pressed={language === "es"}>ES</button>
            </div>
          )}
          <small className="cq-powered"><i aria-hidden="true">✦</i>{powered}</small>
        </div>
      </div>
    </header>
  );
}

function StepProgress({ step, stepLabel, ofLabel }: { step: number; stepLabel: string; ofLabel: string }) {
  return (
    <div className="cq-progress" aria-label={`${stepLabel} ${step} ${ofLabel} 4`}>
      <div className="cq-progress-copy"><strong aria-current="step">{stepLabel} {step} {ofLabel} 4</strong><span>{Math.round(step * 25)}%</span></div>
      <div className="cq-progress-track"><span style={{ width: `${step * 25}%` }} /></div>
      <div className="cq-progress-dots" aria-hidden="true">{[1,2,3,4].map((item) => <i className={item <= step ? "complete" : ""} key={item}>{item < step ? "✓" : item}</i>)}</div>
    </div>
  );
}

function StepCard({ title, children, side }: { title: string; children: ReactNode; side?: ReactNode }) {
  return (
    <div className={`cq-step-layout ${side ? "has-side" : ""}`}>
      <section className="cq-step-card cq-card">
        <h1>{title}</h1>
        {children}
      </section>
      {side && <aside className="cq-side-summary cq-card">{side}</aside>}
    </div>
  );
}

function StepActions({ back, next, onBack, onNext }: { back: string; next: string; onBack: () => void; onNext: () => void }) {
  return (
    <div className="cq-step-actions">
      <button type="button" className="cq-button cq-button-secondary" onClick={onBack}>{back}</button>
      <button type="button" className="cq-button cq-button-primary" onClick={onNext}>{next}<span aria-hidden="true">→</span></button>
    </div>
  );
}

function Field({ label, htmlFor, error, required, className = "", children }: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`cq-field ${className}`} htmlFor={htmlFor}>
      <span>{label}{required && <b aria-hidden="true"> *</b>}</span>
      {children}
      {error && <em id={`${htmlFor}-error`}>{error}</em>}
    </label>
  );
}

function Counter({ label, value, onChange, minimum, maximum }: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  minimum: number;
  maximum: number;
}) {
  return (
    <div className="cq-counter">
      <span>{label}</span>
      <div>
        <button type="button" aria-label={`${label} −`} onClick={() => onChange(Math.max(minimum, value - 1))} disabled={value <= minimum}>−</button>
        <strong aria-live="polite">{value}</strong>
        <button type="button" aria-label={`${label} +`} onClick={() => onChange(Math.min(maximum, value + 1))} disabled={value >= maximum}>+</button>
      </div>
    </div>
  );
}

function SelectionSummary({ estimator, language, selection, customer, expanded = false }: {
  estimator: PublicEstimator;
  language: SupportedLanguage;
  selection: {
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
  customer?: CustomerFields;
  expanded?: boolean;
}) {
  const t = estimatorCopy[language];
  const addOns = estimator.addOns.filter((addOn) => selection.addOnIds.includes(addOn.id));
  return (
    <div className="cq-summary">
      <div className="cq-estimate-building"><span aria-hidden="true">⌾</span><p><small>{language === "en" ? "DEMO ESTIMATE" : "ESTIMACIÓN DE PRUEBA"}</small><strong>{expanded ? t.summary : language === "en" ? "Building your price" : "Preparando tu precio"}</strong></p><i aria-hidden="true">{expanded ? "✓" : "•••"}</i></div>
      <h2>{expanded ? t.summary : t.selectionSummary}</h2>
      <dl>
        <div><dt>{t.services[selection.service]}</dt><dd>{selection.sqft.toLocaleString()} ft²</dd></div>
        <div><dt>{t.bedrooms}</dt><dd>{selection.bedrooms}</dd></div>
        <div><dt>{t.bathrooms}</dt><dd>{selection.bathrooms}</dd></div>
        <div><dt>{t.condition}</dt><dd>{t.conditionLevels[selection.conditionLevel - 1]}</dd></div>
        <div><dt>{t.frequency}</dt><dd>{t.frequencies[selection.frequency]}</dd></div>
        {addOns.length > 0 && <div><dt>{t.addExtras}</dt><dd>{addOns.map((item) => language === "en" ? item.nameEn : item.nameEs).join(", ")}</dd></div>}
        {customer?.preferredDate && <div><dt>{t.date}</dt><dd>{customer.preferredDate}</dd></div>}
      </dl>
      {!expanded && <p>{language === "en" ? "You can review everything before submitting. No price is shown yet." : "Podrás revisar todo antes de enviar. El precio aún no se muestra."}</p>}
    </div>
  );
}
