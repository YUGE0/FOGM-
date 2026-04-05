// src/pages/DepositsWithdrawl.jsx
import { useMemo, useState, useEffect } from "react";
import axios from "axios";
import "./DepositsWithdrawl.css";

/** ----------------- SIMPLE GATE (frontend-only) ----------------- */
const STORAGE_KEY = "wd_auth_ok_v1";
const DIGEST = import.meta.env.VITE_WITHDRAW_DIGEST || ""; // sha256("ID:Password")

async function sha256Hex(text) {
  const subtle =
    typeof window !== "undefined" && window.crypto?.subtle
      ? window.crypto.subtle
      : null;
  if (!subtle)
    throw new Error("Secure hash not available; use HTTPS + modern browser.");
  const bytes = new TextEncoder().encode(text);
  const buf = await subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(buf)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function Gate({ onUnlock }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErr("");
    setLoading(true);
    try {
      if (!DIGEST)
        throw new Error("Gate not configured (VITE_WITHDRAW_DIGEST missing).");
      const hex = await sha256Hex(`${user}:${pass}`);
      if (hex === DIGEST) {
        sessionStorage.setItem(STORAGE_KEY, "1");
        onUnlock();
      } else {
        setErr("Invalid ID or password.");
      }
    } catch (ex) {
      setErr(ex?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="title">Back-office Login</h2>
      <p className="subtitle">Only authorized staff may proceed.</p>
      <form onSubmit={submit} className="form">
        <label>
          <span>ID</span>
          <input
            value={user}
            onChange={(e) => setUser(e.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label>
          <span>Password</span>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        <button className="btn" disabled={loading}>
          {loading ? "Checking..." : "Enter"}
        </button>
      </form>
      {err && <p className="error">{err}</p>}
    </div>
  );
}

/** ----------------- METHODS + FIELD SCHEMA ----------------- */
const METHOD_KEYS = ["P2P_BANK_IN"]; // add "P2P_BANK_IN" later if enabled

const METHOD_FIELDS = {
  P2P_UPI: [{ field: "upiId", label: "UPI ID (name@bank)", required: true }],
  P2P_BANK_IN: [
    { field: "accountNumber", label: "Account Number", required: true },
    { field: "ifscCode", label: "IFSC Code", required: true },
    {
      field: "accountType",
      label: "Account Type",
      required: true,
      placeholder: "Bank",
    },
    { field: "bankName", label: "Bank Name", required: true },
    { field: "branchName", label: "Branch Name", required: true },
  ],
};

function WithdrawForm() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // top-level fields
  const [takerName, setTakerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("P2P_BANK_IN"); // or "P2P_UPI"
  const [fields, setFields] = useState({});
  const [language, setLanguage] = useState("en");

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [resp, setResp] = useState("");

  const methodFields = useMemo(
    () => METHOD_FIELDS[paymentMethod] || [],
    [paymentMethod],
  );

  const updateField = (k, v) => setFields((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setErr("");
    setResp("");

    if (!API_BASE_URL) {
      setErr("Backend base URL (VITE_API_BASE_URL) is not configured.");
      return;
    }
    const amt = Number(amount);
    if (!takerName || !email || Number.isNaN(amt) || amt <= 0) {
      setErr("Enter valid Name, Email and Amount (INR).");
      return;
    }

    // method-specific required fields
    for (const f of methodFields) {
      const val = (fields[f.field] ?? "").toString().trim();
      if (f.required && !val) {
        setErr(`Missing: ${f.label}`);
        return;
      }
    }

    // lightweight client-side validation (helps avoid provider rejections)
    if (paymentMethod === "P2P_UPI") {
      const upi = String(fields.upiId || "").trim();
      if (!/^[a-z0-9.\-_]{2,}@[a-z]{2,}$/i.test(upi)) {
        setErr("Enter a valid UPI ID (e.g., name@icici).");
        return;
      }
    }
    if (paymentMethod === "BANK_IN") {
      const ifsc = String(fields.ifscCode || "")
        .trim()
        .toUpperCase();
      if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) {
        setErr("Enter a valid IFSC (e.g., SBIN0001537).");
        return;
      }
    }

    // normalize IFSC + accountType default
    const paymentFields = { ...fields };
    if (paymentFields.ifscCode) {
      paymentFields.ifscCode = String(paymentFields.ifscCode).toUpperCase();
    }
    if (paymentMethod === "BANK_IN" && !paymentFields.accountType) {
      paymentFields.accountType = "Bank";
    }

    setLoading(true);
    try {
      const payload = {
        amount: String(amt),
        takerName: takerName.trim(),
        paymentMethod, // "P2P_UPI" | "BANK_IN"
        paymentFields: {
          ...paymentFields,
          name: takerName.trim(), // payee name inside payeeAccountInfos
        },
        // these are used by backend to include in the signed body
        email: email.trim(),
        phone: phone.trim(),
        language,
      };

      const r = await axios.post(`${API_BASE_URL}/api/create-payout`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      setResp(JSON.stringify(r.data ?? {}, null, 2));
    } catch (ex) {
      setErr(ex?.response?.data?.error || ex?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="title">CheesePay Payout</h2>
      <p className="subtitle">
        Fill the details and submit to create a payout.
      </p>

      <form onSubmit={submit} className="form">
        {/* Core customer details */}
        <label>
          <span>Customer Name</span>
          <input
            value={takerName}
            onChange={(e) => setTakerName(e.target.value)}
            placeholder="Name as per bank/UPI"
            required
          />
        </label>

        <label>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="customer@email.com"
            required
          />
        </label>

        <label>
          <span>Phone</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="9123456789"
          />
        </label>

        <label>
          <span>Amount (INR)</span>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 1000"
            required
          />
        </label>

        <label>
          <span>Payment Method</span>
          <select
            value={paymentMethod}
            onChange={(e) => {
              setPaymentMethod(e.target.value);
              setFields({});
            }}
          >
            {METHOD_KEYS.map((k) => (
              <option key={k} value={k}>
                {k === "P2P_UPI" ? "P2P UPI" : "P2P_BANK IN"}
              </option>
            ))}
          </select>
        </label>

        {/* Method-specific fields */}
        {methodFields.map((f) => (
          <label key={f.field}>
            <span>{f.label}</span>
            <input
              value={fields[f.field] || ""}
              onChange={(e) =>
                setFields((p) => ({ ...p, [f.field]: e.target.value }))
              }
              placeholder={f.placeholder || ""}
              required={!!f.required}
            />
          </label>
        ))}

        <label>
          <span>Language</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English (en)</option>
          </select>
        </label>

        <button className="btn" disabled={loading}>
          {loading ? "Submitting..." : "Create Withdrawal"}
        </button>
      </form>

      {err && <p className="error">{err}</p>}
      {!!resp && (
        <div className="box">
          <p className="box-title">Server Response</p>
          <pre className="pre">{resp}</pre>
        </div>
      )}
    </div>
  );
}

/** ----------------- PAGE WRAPPER ----------------- */
export default function DepositsWithdrawl() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    setAuthed(sessionStorage.getItem(STORAGE_KEY) === "1");
  }, []);
  return (
    <div className="wrap">
      {!authed ? <Gate onUnlock={() => setAuthed(true)} /> : <WithdrawForm />}
    </div>
  );
}
