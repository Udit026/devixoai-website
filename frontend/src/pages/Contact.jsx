import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Page from "../components/Page";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import CTAStrip from "../components/CTAStrip";
import { products } from "../data/products";
import { site } from "../data/site";
import { submitInquiry } from "../services/inquiry";

// ============ CONTACT PAGE ============
// Form fields / dropdown options / error messages yahin se badlo.
// Backend connection: src/services/inquiry.js

const services = ["AI & automation", "Software development", "Product demo", "Technology consulting", "Other"];
const budgets = ["Exploring", "Range agreed", "Prefer to discuss"];

// URL ?interest=... ko service se map karta hai (sirf ye known values chalti hain)
const interestMap = {
  ai: "AI & automation",
  software: "Software development",
  demo: "Product demo",
  consulting: "Technology consulting",
};

const msg = {
  required: "Please complete this field.",
  email: "Enter a valid email address.",
  sending: "Sending your inquiry…",
  success: "Thanks for getting in touch. We’ve received your inquiry.",
  error: "We couldn’t send your inquiry. Your details are still here. Please try again.",
};

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function Field({ id, label, required, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-sm text-body">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [params] = useSearchParams();
  const initialService = interestMap[params.get("interest")] || "";
  const initialProduct = products.find((p) => p.slug === params.get("product"))?.slug || "";

  const [values, setValues] = useState({
    name: "", email: "", company: "", phone: "",
    service: initialService, product: initialProduct, budget: "", description: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const validate = (v) => {
    const e = {};
    if (!v.name.trim()) e.name = msg.required;
    if (!v.email.trim()) e.email = msg.required;
    else if (!emailOk(v.email.trim())) e.email = msg.email;
    if (!v.service) e.service = msg.required;
    if (!v.description.trim()) e.description = msg.required;
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (status === "sending") return; // double-submit se bachao
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitInquiry({ ...values, product: values.service === "Product demo" ? values.product : "" });
      setStatus("success");
    } catch {
      setStatus("error"); // values state mein rehte hain, form clear nahi hota
    }
  };

  const inputCls = (k) => `input-field ${errors[k] ? "input-error" : ""}`;
  const aria = (k) => ({
    "aria-invalid": errors[k] ? "true" : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  // "Schedule a consultation": scheduling link ho to wahan, warna form par
  const scheduleCta = site.schedulingUrl
    ? { label: "Schedule a consultation", href: site.schedulingUrl }
    : { label: "Schedule a consultation", to: "#inquiry" };

  const showProduct = useMemo(() => values.service === "Product demo", [values.service]);

  return (
    <Page
      title="Contact Devixo India — Projects & Product Demos"
      description="Tell Devixo India about your software project, AI automation workflow or product demo request. Share your goals and what you need to explore."
    >
      <PageHero
        eyebrow="Contact Devixo India"
        title="Tell us what you’re working on."
        text="Share a project idea, a process you want to automate or the product you’d like to see. Start with the outcome you want to achieve."
        actions={[
          { ...scheduleCta },
          { label: "Explore our products", to: "/products", variant: "outline" },
        ]}
        art={{ variant: "panels", tiles: "bars", labels: ["Project", "Workflow", "Product demo"], caption: "Project inquiry · Illustrative" }}
      />

      <Section id="inquiry" title="Tell us about your project">
        {status === "success" ? (
          <p role="status" className="mt-6 rounded-2xl bg-accent-tint p-6 text-lg font-semibold text-navy">
            {msg.success}
          </p>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-8">
            <p className="mb-6 text-sm text-body">
              Fields marked required must be completed. Share only the information needed to discuss your request.
            </p>
            <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
              <Field id="name" label="Name" required error={errors.name}>
                <input id="name" name="name" autoComplete="name" required value={values.name} onChange={set("name")} placeholder="Your full name" className={inputCls("name")} {...aria("name")} />
              </Field>

              <Field id="email" label="Business email" required error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" required value={values.email} onChange={set("email")} placeholder="you@company.com" className={inputCls("email")} {...aria("email")} />
              </Field>

              <Field id="company" label="Company">
                <input id="company" name="company" autoComplete="organization" value={values.company} onChange={set("company")} placeholder="Organisation name, if applicable" className={inputCls("company")} />
              </Field>

              <Field id="phone" label="Phone number">
                <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} placeholder="Optional, include the country code" className={inputCls("phone")} />
              </Field>

              <Field id="service" label="Service required" required error={errors.service}>
                <select id="service" name="service" required value={values.service} onChange={set("service")} className={inputCls("service")} {...aria("service")}>
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>

              <Field id="budget" label="Project budget">
                <select id="budget" name="budget" value={values.budget} onChange={set("budget")} className={inputCls("budget")}>
                  <option value="">Select an option</option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </Field>

              {showProduct && (
                <Field id="product" label="Product">
                  <select id="product" name="product" value={values.product} onChange={set("product")} className={inputCls("product")}>
                    <option value="">Select a product</option>
                    {products.map((p) => (
                      <option key={p.slug} value={p.slug}>{p.name}</option>
                    ))}
                  </select>
                </Field>
              )}

              <div className={showProduct ? "md:col-span-2" : ""}>
                <Field id="description" label="Project description" required error={errors.description}>
                  <textarea
                    id="description" name="description" rows={5} required
                    value={values.description} onChange={set("description")}
                    placeholder="Tell us about the users, the work today and what you’d like to improve. For a demo, name the product."
                    className={inputCls("description")} {...aria("description")}
                  />
                </Field>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
                Send inquiry
              </button>
              <p role="status" className={`text-sm font-medium ${status === "error" ? "text-red-700" : "text-body"}`}>
                {status === "sending" && msg.sending}
                {status === "error" && msg.error}
              </p>
            </div>
          </form>
        )}
      </Section>

      <Section
        title="What happens next"
        text="We’ll review your inquiry and use the details to focus the first conversation. If you’re exploring a product, tell us which workflow you’d like to see."
      />

      <CTAStrip
        title="Start with a conversation"
        text="For a new project, bring your goal and any systems or deadlines we should know about."
        action={scheduleCta}
      />
    </Page>
  );
}
