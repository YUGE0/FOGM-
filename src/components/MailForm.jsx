import { useState } from "react";
import Roll from "./Roll";

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export default function MailForm({
  id,
  title,
  intro,
  mailto,
  subject,
  fields,
  submitLabel,
  success,
}) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.defaultValue || ""]))
  );
  const [bad, setBad] = useState({});
  const [sent, setSent] = useState(false);

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setBad((b) => ({ ...b, [name]: false }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const nextBad = {};
    fields.forEach((f) => {
      if (!f.required) return;
      const v = String(values[f.name] || "").trim();
      if (!v || (f.type === "email" && !isEmail(v))) nextBad[f.name] = true;
    });
    setBad(nextBad);
    if (Object.keys(nextBad).length) return;

    const val = (n) => String(values[n] || "").trim();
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
    <form id={id} className="form vcard" noValidate onSubmit={onSubmit} style={{ borderRadius: 32, padding: 32 }}>
      {title && <div className="h3">{title}</div>}
      {intro && <p style={{ marginTop: 0 }}>{intro}</p>}
      {rows.map((pair) => (
        <div className={pair.length === 2 ? "two" : undefined} key={pair.map((f) => f.name).join("-")}>
          {pair.map((f) => (
            <div className={`fld ${bad[f.name] ? "bad" : ""}`} key={f.name}>
              <label htmlFor={`${id}-${f.name}`}>
                {f.label}{" "}
                {f.required ? (
                  <span aria-hidden="true" style={{ color: "#7EA0FF" }}>
                    *
                  </span>
                ) : f.optional ? (
                  <span style={{ fontWeight: 500, color: "#8394B5" }}>(optional)</span>
                ) : null}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  id={`${id}-${f.name}`}
                  name={f.name}
                  required={f.required}
                  value={values[f.name]}
                  onChange={(e) => set(f.name, e.target.value)}
                />
              ) : f.type === "select" ? (
                <select
                  id={`${id}-${f.name}`}
                  name={f.name}
                  className="select"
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
                />
              )}
              <div className="err">{f.error || "This field is required."}</div>
            </div>
          ))}
        </div>
      ))}
      <button className="btn btn--primary btn-lg" type="submit" data-fx>
        <Roll>{submitLabel}</Roll>
      </button>
      <div className={`ok ${sent ? "show" : ""}`} role="status">
        {success}
      </div>
    </form>
  );
}
