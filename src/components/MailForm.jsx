import { useState } from "react";
import Btn from "./Btn";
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
    <form id={id} className="grid gap-4 rounded-[32px] border border-white/[0.09] bg-[#0c1830] p-8" noValidate onSubmit={onSubmit}>
      {title && <div className={h3}>{title}</div>}
      {intro && <p className="mt-0 text-[15px] leading-[1.6] text-[#a3b3d1]">{intro}</p>}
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
      <Btn type="submit" size="lg" block roll>
        {submitLabel}
      </Btn>
      {sent && (
        <div className="rounded-[18px] border border-[rgba(47,211,154,0.35)] bg-[rgba(47,211,154,0.1)] px-[18px] py-4 text-[15px] leading-[1.55] text-[#bff3dd]" role="status">
          {success}
        </div>
      )}
    </form>
  );
}
