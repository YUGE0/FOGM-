import { useRef, useState } from "react";
import Btn from "./Btn";
import TurnstileField from "./TurnstileField";
import { cx, h3 } from "../ui";

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

const field =
  "min-h-[52px] w-full rounded-2xl border border-white/[0.14] bg-[#08132a] px-4 py-3.5 font-sans text-[16px] font-medium text-[#eaf0ff] transition focus:border-[#7ea0ff] focus:shadow-[0_0_0_4px_rgba(23,71,230,0.25)] focus:outline-none";

export default function MailForm({
  id,
  title,
  intro,
  mailto,
  subject,
  endpoint,
  fields,
  submitLabel,
  success,
}) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.defaultValue || ""]))
  );
  const [company, setCompany] = useState("");
  const captchaRef = useRef(null);
  const [bad, setBad] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setBad((b) => ({ ...b, [name]: false }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextBad = {};
    fields.forEach((f) => {
      if (!f.required) return;
      const v = String(values[f.name] || "").trim();
      if (!v || (f.type === "email" && !isEmail(v))) nextBad[f.name] = true;
    });
    fields.forEach((f) => {
      if (f.type !== "tel") return;
      const v = String(values[f.name] || "").trim();
      if (v && v.replace(/\D/g, "").length < 7) nextBad[f.name] = true;
    });
    setBad(nextBad);
    if (Object.keys(nextBad).length) return;

    const val = (n) => String(values[n] || "").trim();

    if (endpoint) {
      setSending(true);
      setSubmitError("");
      const apiUrl = (import.meta.env.VITE_LEADS_API_URL || "http://localhost:3000").replace(/\/$/, "");
      const payload = Object.fromEntries(fields.map((f) => [f.name, val(f.name)]));
      payload.company = company.trim();

      try {
        payload.captchaToken = await captchaRef.current.execute();
        const res = await fetch(`${apiUrl}${endpoint}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.ok === false) {
          throw new Error(data.message || "The form could not be sent. Please try again or email us directly.");
        }
        setSent(true);
      } catch (error) {
        setSubmitError(error.message || "The form could not be sent. Please try again or email us directly.");
      } finally {
        setSending(false);
      }
      return;
    }

    const subj =
      (subject || "Website enquiry") +
      (val("topic") ? " — " + val("topic") : "") +
      (val("name") ? " — " + val("name") : "");
    const lines = [
      ["Name", val("name")],
      ["Email", val("email")],
      ["Phone", val("phone")],
      ["Country", val("country")],
      ["Account number", val("account")],
      ["Topic", val("topic")],
    ]
      .filter((x) => x[1])
      .map((x) => x[0] + ": " + x[1]);
    const body = lines.join("\n") + "\n\n" + val("message");
    window.location.href =
      "mailto:" + mailto + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
    setSent(true);
  };

  const rows = [];
  for (let i = 0; i < fields.length; i += 1) {
    const f = fields[i];
    const next = fields[i + 1];
    if (f.half && next?.half) {
      rows.push([f, next]);
      i += 1;
    } else {
      rows.push([f]);
    }
  }

  return (
    <form id={id} className="relative grid gap-4 overflow-hidden rounded-[32px] border border-white/[0.09] bg-[#0c1830] p-8" noValidate onSubmit={onSubmit}>
      {sent && (
        <div
          className="absolute inset-0 z-[2] flex flex-col items-center justify-center bg-[#0c1830] px-8 py-10 text-center"
          role="status"
        >
          <span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-[rgba(47,211,154,0.14)] text-[26px] text-[#2fd39a]" aria-hidden="true">
            ✓
          </span>
          <p className="m-0 max-w-[440px] text-[17px] leading-[1.65] text-[#bff3dd] [&_a]:font-semibold [&_a]:text-white [&_a]:underline">{success}</p>
        </div>
      )}
      <div className={cx("grid gap-4", sent && "invisible")} aria-hidden={sent || undefined} inert={sent ? "" : undefined}>
      {title && <div className={h3}>{title}</div>}
      {intro && <p className="mt-0 text-[15px] leading-[1.6] text-[#a3b3d1]">{intro}</p>}
      {endpoint && (
        <div hidden aria-hidden="true">
          <label htmlFor={`${id}-company`}>Company</label>
          <input
            id={`${id}-company`}
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
      )}
      {rows.map((pair) => (
        <div className={pair.length === 2 ? "grid grid-cols-2 gap-4 max-[640px]:grid-cols-1" : undefined} key={pair.map((f) => f.name).join("-")}>
          {pair.map((f) => (
            <div key={f.name}>
              <label htmlFor={`${id}-${f.name}`} className="mb-2 block text-[13px] font-semibold text-[#a3b3d1]">
                {f.label}{" "}
                {f.required ? (
                  <span aria-hidden="true" className="text-[#7EA0FF]">
                    *
                  </span>
                ) : f.optional ? (
                  <span className="font-medium text-[#8394B5]">(optional)</span>
                ) : null}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  id={`${id}-${f.name}`}
                  name={f.name}
                  required={f.required}
                  value={values[f.name]}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={cx(field, "min-h-[150px] resize-y", bad[f.name] && "border-[#ff6b74]")}
                />
              ) : f.type === "select" ? (
                <select
                  id={`${id}-${f.name}`}
                  name={f.name}
                  className={cx(field, "select-field", bad[f.name] && "border-[#ff6b74]")}
                  value={values[f.name]}
                  onChange={(e) => set(f.name, e.target.value)}
                >
                  {f.options.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  id={`${id}-${f.name}`}
                  name={f.name}
                  type={f.type || "text"}
                  required={f.required}
                  autoComplete={f.autoComplete}
                  inputMode={f.inputMode}
                  value={values[f.name]}
                  onChange={(e) => set(f.name, e.target.value)}
                  className={cx(field, bad[f.name] && "border-[#ff6b74]")}
                />
              )}
              {bad[f.name] && <div className="mt-1.5 text-[13px] text-[#ff8a90]">{f.error || "This field is required."}</div>}
            </div>
          ))}
        </div>
      ))}
      {endpoint && <TurnstileField ref={captchaRef} />}
      <Btn type="submit" size="lg" block roll disabled={sending}>
        {sending ? "Sending…" : submitLabel}
      </Btn>
      {submitError && (
        <div className="rounded-[18px] border border-[rgba(255,107,116,0.35)] bg-[rgba(255,107,116,0.1)] px-[18px] py-4 text-[15px] leading-[1.55] text-[#ffb3b8]" role="alert">
          {submitError}
        </div>
      )}
      </div>
    </form>
  );
}
