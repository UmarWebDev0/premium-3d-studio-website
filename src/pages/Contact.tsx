import { useState, type FormEvent } from "react";
import PageHero from "../components/PageHero";
import { Button } from "../components/ui";
import { SERVICES } from "../content/services";
import { SITE } from "../content/site";
import { inquiryText, readInquiries, writeInquiries, type Inquiry } from "../lib/inquiries";
import { scrollToEl } from "../lib/motion";

const EMPTY = { name: "", email: "", company: "", phone: "", timeline: "", budget: "", message: "" };
type Fields = typeof EMPTY;

export default function Contact({ preset }: { preset?: string }) {
  const [f, setF] = useState<Fields>(EMPTY);
  const [services, setServices] = useState<string[]>(() => SERVICES.filter((s) => preset?.split("+").includes(s.id)).map((s) => s.title));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<Inquiry | null>(null);
  const [saved, setSaved] = useState(true);
  const [copied, setCopied] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) er.email = "Enter a valid email address.";
    if (!services.length) er.services = "Choose at least one service.";
    if (f.message.trim().length < 20) er.message = "A few more words please (20 characters or more).";
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) {
      const el = e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus({ preventScroll: true });
      scrollToEl(el ?? null, -160);
      return;
    }
    const inquiry: Inquiry = { ...f, id: `${Date.now()}`, createdAt: new Date().toISOString(), services, status: "New" };
    setSaved(writeInquiries([inquiry, ...readInquiries()]));
    setSent(inquiry);
    requestAnimationFrame(() => scrollToEl(document.getElementById("enquiry")));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText(sent!));
      setCopied("Copied to clipboard.");
    } catch {
      setCopied("Copy isn't available here. Use the email button instead.");
    }
  };

  const field = (key: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className={`field ${errors[key] ? "has-error" : ""}`}>
      <input name={key} placeholder=" " value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-err` : undefined} {...props} />
      <span>{label}</span>
      {errors[key] && <em id={`${key}-err`} role="alert">{errors[key]}</em>}
    </label>
  );

  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us what you *want to move.*" text="A few honest lines are enough to start. Choose your services and describe the project." />
      <section className="section on-bone !pt-20" id="enquiry">
        <div className="wrap contact">
          {sent ? (
            <div className="sent" role="status">
              <svg viewBox="0 0 80 80" width="90" aria-hidden><circle cx="40" cy="40" r="38" fill="#ff5c2f" /><path className="sent-tick" d="m24 41 11 11 22-24" fill="none" stroke="#100b0e" strokeWidth="5" /></svg>
              <h2 className="d3">Your brief is ready, {sent.name.split(" ")[0]}.</h2>
              <p className="lead"><strong>It has not been sent yet.</strong> No server is connected at this stage. {saved ? "A copy is saved in this browser only." : "This browser blocked local saving."} Send it with your email app or copy it.</p>
              <pre>{inquiryText(sent)}</pre>
              <div className="flex flex-wrap gap-3">
                <a className="btn btn-dark !pr-7" href={`mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry — " + sent.name)}&body=${encodeURIComponent(inquiryText(sent))}`}>Open in email app</a>
                <Button onClick={copy} variant="ghost">Copy brief</Button>
                <button className="tlink" onClick={() => { setSent(null); setF(EMPTY); setServices([]); setCopied(""); }}>Start another</button>
              </div>
              <p className="mono" aria-live="polite">{copied}</p>
            </div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <fieldset>
                <legend className="eyebrow">1 · What do you need?</legend>
                <div className="pick">
                  {SERVICES.map((s, i) => (
                    <label key={s.id} className={services.includes(s.title) ? "is-on" : ""}>
                      <input type="checkbox" name={i === 0 ? "services" : undefined} checked={services.includes(s.title)} onChange={() => setServices((v) => (v.includes(s.title) ? v.filter((x) => x !== s.title) : [...v, s.title]))} />
                      <span className="mono">{s.no}</span>{s.title}
                    </label>
                  ))}
                </div>
                {errors.services && <em className="ferr" role="alert">{errors.services}</em>}
              </fieldset>
              <fieldset>
                <legend className="eyebrow">2 · The project</legend>
                <label className={`field ${errors.message ? "has-error" : ""}`}>
                  <textarea name="message" rows={5} placeholder=" " value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} aria-invalid={!!errors.message} />
                  <span>Project description *</span>
                  {errors.message && <em role="alert">{errors.message}</em>}
                </label>
                <div className="two">
                  {field("timeline", "Ideal timeline (optional)")}
                  {field("budget", "Budget range (optional)")}
                </div>
              </fieldset>
              <fieldset>
                <legend className="eyebrow">3 · About you</legend>
                <div className="two">
                  {field("name", "Your name *", { autoComplete: "name" })}
                  {field("email", "Email *", { type: "email", autoComplete: "email" })}
                  {field("company", "Company (optional)", { autoComplete: "organization" })}
                  {field("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
                </div>
              </fieldset>
              <Button type="submit" variant="dark">Prepare my enquiry</Button>
            </form>
          )}
          <aside className="contact-card on-plum">
            <p className="eyebrow">Studio</p>
            <dl>
              <dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
              <dt>Phone</dt><dd>{SITE.phone}</dd>
              <dt>Location</dt><dd>{SITE.location}</dd>
              <dt>Hours</dt><dd>{SITE.hours}</dd>
            </dl>
            <p className="mono opacity-60">Placeholder details — update in src/content/site.ts</p>
          </aside>
        </div>
      </section>
    </>
  );
}
