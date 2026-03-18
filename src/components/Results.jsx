import { useState } from "react";
import { formatKES } from "../utils/taxCalc";
import styles from "./Results.module.css";

function Bar({ label, amount, total, color, sublabel }) {
  const pct = Math.round((amount / total) * 100);
  return (
    <div className={styles.barRow}>
      <div className={styles.barMeta}>
        <span className={styles.barLabel}>{label}</span>
        <span className={styles.barAmt}>{formatKES(amount)}</span>
      </div>
      {sublabel && <span className={styles.barSub}>{sublabel}</span>}
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className={styles.barPct}>{pct}%</span>
    </div>
  );
}

function StatCard({ label, value, sub, accent, delay }) {
  return (
    <div className={styles.statCard} style={{ animationDelay: delay }}>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue} style={accent ? { color: accent } : {}}>{value}</span>
      {sub && <span className={styles.statSub}>{sub}</span>}
    </div>
  );
}

function getRunwayMessage(runway) {
  if (runway >= 30) return { msg: "Healthy financial position", color: "var(--green)", bg: "var(--green-light)" };
  if (runway >= 15) return { msg: "Moderate — room to save more", color: "var(--amber)", bg: "var(--amber-light)" };
  return { msg: "Tight — review your expenses", color: "var(--red)", bg: "var(--red-light)" };
}

export default function Results({ result, inputs, onReset }) {
  const [view, setView] = useState("overview");
  const runwayInfo = getRunwayMessage(result.runway);

  const deductionItems = [
    { label: "PAYE Tax", amount: result.paye, sublabel: `${result.effectiveTaxRate}% effective rate`, color: "#FF6B6B" },
    { label: "NHIF", amount: result.nhif, sublabel: "Health insurance", color: "#FFA94D" },
    { label: "NSSF", amount: result.nssf, sublabel: "Tier I & II pension", color: "#FFD43B" },
    { label: "Housing Levy", amount: result.housingLevy, sublabel: "1.5% of gross", color: "#A9E34B" },
    ...(result.pension > 0 ? [{ label: "Voluntary Pension", amount: result.pension, sublabel: "Tax-deductible", color: "#74C0FC" }] : []),
  ];

  return (
    <div className={styles.page}>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>₭</span>
          <span className={styles.logoText}>SalaryCheck</span>
        </div>
        <button className={styles.resetBtn} onClick={onReset}>← Recalculate</button>
      </header>

      {/* Hero result */}
      <div className={styles.heroResult}>
        <div className={styles.heroLeft}>
          <p className={styles.heroLabel}>Your real take-home</p>
          <h1 className={styles.heroAmount}>{formatKES(result.netSalary)}</h1>
          <p className={styles.heroSub}>per month after all statutory deductions</p>
          <div className={styles.grossRow}>
            <span className={styles.grossLabel}>Gross salary</span>
            <span className={styles.grossAmt}>{formatKES(result.gross)}</span>
            <span className={styles.grossArrow}>→</span>
            <span className={styles.grossNet}>{formatKES(result.netSalary)}</span>
            <span className={styles.grossDiff}>−{formatKES(result.totalDeductions)} ({result.deductionRate}%)</span>
          </div>
        </div>
        <div className={styles.heroRight}>
          <div className={styles.runwayCard} style={{ background: runwayInfo.bg, borderColor: runwayInfo.color + "33" }}>
            <span className={styles.runwayTitle} style={{ color: runwayInfo.color }}>Financial runway</span>
            <span className={styles.runwayPct} style={{ color: runwayInfo.color }}>{result.runway}%</span>
            <span className={styles.runwayMsg}>{runwayInfo.msg}</span>
            <span className={styles.runwayDesc}>of gross left after all deductions & fixed expenses</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        {["overview", "deductions", "breakdown"].map(t => (
          <button
            key={t}
            className={`${styles.tab} ${view === t ? styles.tabActive : ""}`}
            onClick={() => setView(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.content}>

        {/* OVERVIEW */}
        {view === "overview" && (
          <div className={styles.overviewGrid}>
            <StatCard label="Net salary" value={formatKES(result.netSalary)} sub="After statutory deductions" delay="0.05s" />
            <StatCard label="Spendable income" value={formatKES(Math.max(result.spendable, 0))} sub="After fixed expenses" accent="var(--green)" delay="0.1s" />
            <StatCard label="Real hourly rate" value={`KSh ${result.realHourly.toLocaleString()}`} sub="Based on 160hrs/month" delay="0.15s" />
            <StatCard label="Total deductions" value={formatKES(result.totalDeductions)} sub={`${result.deductionRate}% of gross`} accent="var(--red)" delay="0.2s" />

            {/* Visual donut-style summary */}
            <div className={styles.summaryCard}>
              <div className={styles.summaryTitle}>Where your salary goes</div>
              <div className={styles.summaryBars}>
                <Bar label="Take-home" amount={result.netSalary} total={result.gross} color="var(--green)" />
                <Bar label="PAYE Tax" amount={result.paye} total={result.gross} color="#FF6B6B" />
                <Bar label="NHIF + NSSF" amount={result.nhif + result.nssf} total={result.gross} color="#FFA94D" />
                <Bar label="Housing Levy" amount={result.housingLevy} total={result.gross} color="#FFD43B" />
                {result.pension > 0 && <Bar label="Pension" amount={result.pension} total={result.gross} color="#74C0FC" />}
                {result.fixedExpenses > 0 && <Bar label="Fixed expenses" amount={result.fixedExpenses} total={result.gross} color="#B0ABA5" />}
              </div>
            </div>

            {/* Daily/weekly breakdown */}
            <div className={styles.periodCard}>
              <div className={styles.summaryTitle}>Take-home by period</div>
              <div className={styles.periodGrid}>
                <div className={styles.periodItem}>
                  <span className={styles.periodLabel}>Daily</span>
                  <span className={styles.periodAmt}>{formatKES(Math.round(result.netSalary / 22))}</span>
                </div>
                <div className={styles.periodItem}>
                  <span className={styles.periodLabel}>Weekly</span>
                  <span className={styles.periodAmt}>{formatKES(Math.round(result.netSalary / 4))}</span>
                </div>
                <div className={styles.periodItem}>
                  <span className={styles.periodLabel}>Monthly</span>
                  <span className={styles.periodAmt}>{formatKES(result.netSalary)}</span>
                </div>
                <div className={styles.periodItem}>
                  <span className={styles.periodLabel}>Annual</span>
                  <span className={styles.periodAmt}>{formatKES(result.netSalary * 12)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DEDUCTIONS */}
        {view === "deductions" && (
          <div className={styles.deductionsList}>
            <div className={styles.deductionHeader}>
              <span>Total deductions</span>
              <span className={styles.deductionTotal}>{formatKES(result.totalDeductions)}</span>
            </div>
            {deductionItems.map((item, i) => (
              <div key={i} className={styles.deductionRow} style={{ animationDelay: `${i * 0.06}s` }}>
                <div className={styles.deductionDot} style={{ background: item.color }} />
                <div className={styles.deductionInfo}>
                  <span className={styles.deductionName}>{item.label}</span>
                  {item.sublabel && <span className={styles.deductionSub}>{item.sublabel}</span>}
                </div>
                <div className={styles.deductionRight}>
                  <span className={styles.deductionAmt}>{formatKES(item.amount)}</span>
                  <span className={styles.deductionPct}>{Math.round((item.amount / result.gross) * 100)}%</span>
                </div>
              </div>
            ))}
            <div className={styles.deductionNote}>
              <strong>Why so much?</strong> Kenya's statutory deductions (PAYE, NHIF, NSSF, Housing Levy) are mandatory for all formal employees. PAYE alone can take 25–35% of gross at higher salary bands.
            </div>
          </div>
        )}

        {/* BREAKDOWN */}
        {view === "breakdown" && (
          <div className={styles.breakdownWrap}>
            <div className={styles.payslip}>
              <div className={styles.payslipHeader}>
                <span className={styles.payslipTitle}>Payslip Summary</span>
                <span className={styles.payslipBadge}>2024</span>
              </div>
              <div className={styles.payslipRow}>
                <span>Gross salary</span>
                <span>{formatKES(result.gross)}</span>
              </div>
              <div className={styles.payslipDivider}>Statutory deductions</div>
              <div className={styles.payslipRow + " " + styles.deductRow}>
                <span>PAYE Tax</span><span>− {formatKES(result.paye)}</span>
              </div>
              <div className={styles.payslipRow + " " + styles.deductRow}>
                <span>NHIF</span><span>− {formatKES(result.nhif)}</span>
              </div>
              <div className={styles.payslipRow + " " + styles.deductRow}>
                <span>NSSF (Tier I & II)</span><span>− {formatKES(result.nssf)}</span>
              </div>
              <div className={styles.payslipRow + " " + styles.deductRow}>
                <span>Housing Levy</span><span>− {formatKES(result.housingLevy)}</span>
              </div>
              {result.pension > 0 && (
                <div className={styles.payslipRow + " " + styles.deductRow}>
                  <span>Voluntary Pension</span><span>− {formatKES(result.pension)}</span>
                </div>
              )}
              <div className={styles.payslipTotal}>
                <span>Net Salary</span><span>{formatKES(result.netSalary)}</span>
              </div>
              {result.fixedExpenses > 0 && (
                <>
                  <div className={styles.payslipDivider}>Fixed expenses</div>
                  <div className={styles.payslipRow + " " + styles.deductRow}>
                    <span>Total fixed outgoings</span><span>− {formatKES(result.fixedExpenses)}</span>
                  </div>
                  <div className={styles.payslipTotal} style={{ background: "var(--green-light)", borderColor: "var(--green)" }}>
                    <span style={{ color: "var(--green)" }}>Truly spendable</span>
                    <span style={{ color: "var(--green)" }}>{formatKES(Math.max(result.spendable, 0))}</span>
                  </div>
                </>
              )}
            </div>
            <div className={styles.insightBox}>
              <div className={styles.insightTitle}>💡 What this means</div>
              <p>For every <strong>KSh 100</strong> your employer pays you, you actually receive <strong>KSh {Math.round((result.netSalary / result.gross) * 100)}</strong> in your account.</p>
              <p>Your real hourly rate — accounting for deductions — is <strong>{formatKES(result.realHourly)}/hr</strong>.</p>
              {result.spendable > 0 && (
                <p>After fixed expenses, you have <strong>{formatKES(result.spendable)}</strong> per month for discretionary spending and savings.</p>
              )}
            </div>
          </div>
        )}

      </div>

      <footer className={styles.footer}>
        <span>SalaryCheck Kenya · 2024 Tax Rates · For reference only</span>
        <button className={styles.resetBtn} onClick={onReset}>Calculate again</button>
      </footer>
    </div>
  );
}