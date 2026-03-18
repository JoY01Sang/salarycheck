import { useState } from "react";
import { calculateAll } from "../utils/taxCalc";
import styles from "./InputForm.module.css";

const EXPENSE_PRESETS = [
  { label: "Rent", key: "rent" },
  { label: "Transport", key: "transport" },
  { label: "Utilities", key: "utilities" },
  { label: "Loan repayment", key: "loan" },
  { label: "Insurance", key: "insurance" },
];

export default function InputForm({ onCalculate }) {
  const [gross, setGross]       = useState("");
  const [pension, setPension]   = useState("");
  const [expenses, setExpenses] = useState({ rent: "", transport: "", utilities: "", loan: "", insurance: "" });
  const [custom, setCustom]     = useState([]);
  const [error, setError]       = useState("");

  const totalExpenses = Object.values(expenses).reduce((s, v) => s + (parseFloat(v) || 0), 0)
    + custom.reduce((s, c) => s + (parseFloat(c.amount) || 0), 0);

  const addCustom = () => setCustom(p => [...p, { label: "", amount: "" }]);
  const updateCustom = (i, field, val) => setCustom(p => p.map((c, idx) => idx === i ? { ...c, [field]: val } : c));
  const removeCustom = (i) => setCustom(p => p.filter((_, idx) => idx !== i));

  const handleSubmit = () => {
    const g = parseFloat(gross.replace(/,/g, ""));
    if (!g || g < 1000) { setError("Please enter a valid gross salary (minimum KSh 1,000)."); return; }
    setError("");
    const result = calculateAll(g, parseFloat(pension) || 0, totalExpenses);
    onCalculate(result, { gross: g, pension: parseFloat(pension) || 0, expenses, custom });
  };

  const fmt = (v) => v ? Number(v).toLocaleString() : "";

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>₭</span>
          <span className={styles.logoText}>SalaryCheck</span>
        </div>
        <span className={styles.tagline}>Kenya · 2024 Tax Rates</span>
      </header>

      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroTag}>Free · No signup · Accurate</div>
          <h1 className={styles.heroTitle}>What do you <em>actually</em> take home?</h1>
          <p className={styles.heroSub}>Enter your gross salary and see your real take-home after PAYE, NHIF, NSSF, Housing Levy, and your fixed expenses.</p>
        </div>
      </div>

      <div className={styles.formWrap}>
        <div className={styles.form}>

          {/* Gross salary */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>Your gross monthly salary</div>
            <div className={styles.inputWrap}>
              <span className={styles.inputPrefix}>KSh</span>
              <input
                className={styles.bigInput}
                type="text"
                inputMode="numeric"
                placeholder="0"
                value={gross}
                onChange={e => {
                  const raw = e.target.value.replace(/,/g, "");
                  if (/^\d*$/.test(raw)) setGross(raw ? Number(raw).toLocaleString() : "");
                }}
              />
            </div>
            <p className={styles.inputHint}>This is the figure on your offer letter or payslip before any deductions.</p>
          </div>

          <div className={styles.divider} />

          {/* Pension */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>Additional pension / provident fund <span className={styles.optional}>(optional)</span></div>
            <div className={styles.inputWrap} style={{ maxWidth: 260 }}>
              <span className={styles.inputPrefix}>KSh</span>
              <input
                className={styles.input}
                type="text"
                inputMode="numeric"
                placeholder="0"
                value={pension}
                onChange={e => {
                  const raw = e.target.value.replace(/,/g, "");
                  if (/^\d*$/.test(raw)) setPension(raw ? Number(raw).toLocaleString() : "");
                }}
              />
            </div>
            <p className={styles.inputHint}>Any voluntary pension beyond NSSF — this reduces your taxable income.</p>
          </div>

          <div className={styles.divider} />

          {/* Fixed expenses */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>Your fixed monthly expenses <span className={styles.optional}>(optional)</span></div>
            <p className={styles.inputHint} style={{ marginBottom: 16 }}>Add your non-negotiable monthly outgoings to see your truly spendable income.</p>
            <div className={styles.expenseGrid}>
              {EXPENSE_PRESETS.map(({ label, key }) => (
                <div key={key} className={styles.expenseItem}>
                  <label className={styles.expenseLabel}>{label}</label>
                  <div className={styles.inputWrap}>
                    <span className={styles.inputPrefix}>KSh</span>
                    <input
                      className={styles.input}
                      type="text"
                      inputMode="numeric"
                      placeholder="0"
                      value={expenses[key]}
                      onChange={e => {
                        const raw = e.target.value.replace(/,/g, "");
                        if (/^\d*$/.test(raw)) setExpenses(p => ({ ...p, [key]: raw ? Number(raw).toLocaleString() : "" }));
                      }}
                    />
                  </div>
                </div>
              ))}
              {custom.map((c, i) => (
                <div key={i} className={styles.expenseItem}>
                  <input
                    className={styles.expenseLabelInput}
                    placeholder="Expense name"
                    value={c.label}
                    onChange={e => updateCustom(i, "label", e.target.value)}
                  />
                  <div className={styles.inputWrap}>
                    <span className={styles.inputPrefix}>KSh</span>
                    <input
                      className={styles.input}
                      type="text"
                      inputMode="numeric"
                      placeholder="0"
                      value={c.amount}
                      onChange={e => {
                        const raw = e.target.value.replace(/,/g, "");
                        if (/^\d*$/.test(raw)) updateCustom(i, "amount", raw ? Number(raw).toLocaleString() : "");
                      }}
                    />
                    <button className={styles.removeBtn} onClick={() => removeCustom(i)}>✕</button>
                  </div>
                </div>
              ))}
            </div>
            <button className={styles.addExpenseBtn} onClick={addCustom}>+ Add another expense</button>
            {totalExpenses > 0 && (
              <div className={styles.expenseTotal}>
                Total fixed expenses: <strong>KSh {totalExpenses.toLocaleString()}</strong>
              </div>
            )}
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button className={styles.submitBtn} onClick={handleSubmit}>
            Calculate my take-home →
          </button>

          <p className={styles.disclaimer}>
            Calculated using Kenya 2024 PAYE bands, NHIF rates, NSSF Tier I & II, and the Housing Levy (1.5%). For reference only — consult a tax professional for advice.
          </p>
        </div>
      </div>
    </div>
  );
}