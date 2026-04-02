import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const issueFrequencyData = [
  { issue: "Missing billing contact", count: 4 },
  { issue: "Pricing mismatch", count: 3 },
  { issue: "Wrong address", count: 2 },
  { issue: "Missing PO number", count: 1 },
  { issue: "Wrong payment terms", count: 1 },
  { issue: "Unclear description", count: 1 },
];

const workflowDropoffData = [
  { stage: "Closed Won", count: 6 },
  { stage: "Complete CRM Data", count: 1 },
  { stage: "Clean Handoff", count: 0 },
  { stage: "Correct Invoice", count: 0 },
  { stage: "Disputed", count: 6 },
];

const fieldCoverageData = [
  { field: "Billing Contact", structured: 0, notesOnly: 2, missing: 4 },
  { field: "Billing Address", structured: 2, notesOnly: 1, missing: 3 },
  { field: "Discount", structured: 0, notesOnly: 2, missing: 4 },
  { field: "Payment Terms", structured: 1, notesOnly: 1, missing: 4 },
  { field: "PO Number", structured: 1, notesOnly: 0, missing: 5 },
];

const customerDisputesData = [
  { customer: "Great Lakes", issues: 3 },
  { customer: "Riverbank", issues: 1 },
  { customer: "Lakeview", issues: 1 },
  { customer: "Summit", issues: 1 },
  { customer: "Badger", issues: 1 },
  { customer: "NorthStar", issues: 1 },
];

const manualTouchpointsData = [
  { step: "CRM lookup", count: 6 },
  { step: "Notes review", count: 5 },
  { step: "Slack rep", count: 4 },
  { step: "Contract review", count: 4 },
  { step: "QuickBooks manual entry", count: 6 },
];

// Derived from data/Updated CRM Data.xlsx (All Opportunities sheet)
const opportunityGrowthData = [
  { year: "2022", opportunities: 12 },
  { year: "2023", opportunities: 55 },
  { year: "2024", opportunities: 81 },
  { year: "2025", opportunities: 141 },
  { year: "2026", opportunities: 228 },
];

// New customers by first purchase year + cumulative customer base by year
const customerGrowthData = [
  { year: "2022", newCustomers: 1, totalCustomers: 1 },
  { year: "2023", newCustomers: 17, totalCustomers: 18 },
  { year: "2024", newCustomers: 19, totalCustomers: 37 },
  { year: "2025", newCustomers: 39, totalCustomers: 76 },
  { year: "2026", newCustomers: 11, totalCustomers: 87 },
];

const colors = {
  text: "#0f172a",
  subtleText: "#475569",
  grid: "#e2e8f0",
  cardBorder: "#e2e8f0",
  bg: "#f8fafc",
  primary: "#0f766e",
  secondary: "#0369a1",
  accent: "#334155",
  warning: "#f59e0b",
  danger: "#b91c1c",
};

function ChartCard({ title, subtitle, takeaway, children, className = "" }) {
  return (
    <section
      className={`rounded-xl border bg-white p-5 shadow-sm sm:p-6 ${className}`}
      style={{ borderColor: colors.cardBorder }}
    >
      <header className="mb-4">
        <h2 className="text-lg font-semibold" style={{ color: colors.text }}>
          {title}
        </h2>
        <p className="mt-1 text-sm" style={{ color: colors.subtleText }}>
          {subtitle}
        </p>
      </header>

      <div className="h-72 w-full">{children}</div>

      <p className="mt-4 border-t pt-3 text-sm" style={{ borderColor: colors.cardBorder, color: colors.subtleText }}>
        <span className="font-semibold" style={{ color: colors.text }}>
          Takeaway:
        </span>{" "}
        {takeaway}
      </p>
    </section>
  );
}

function ChartContainer({ children }) {
  return <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>;
}

export default function NorthwoodsSalesToInvoiceDashboard() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-10" style={{ backgroundColor: colors.bg }}>
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: colors.text }}>
            Where the Sales-to-Invoice Process Breaks Down
          </h1>
          <p className="max-w-3xl text-sm sm:text-base" style={{ color: colors.subtleText }}>
            A visual diagnosis of why closed deals are still failing to become clean, dispute-free invoices.
          </p>
        </header>

        <section className="rounded-xl border bg-white p-5 shadow-sm sm:p-6" style={{ borderColor: "#99f6e4" }}>
          <h2 className="text-base font-semibold" style={{ color: "#134e4a" }}>
            Key Insight
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm" style={{ color: "#115e59" }}>
            <li>Critical billing and pricing data is often missing or stored in notes.</li>
            <li>The handoff from Sales to Finance is incomplete.</li>
            <li>
              Finance is reconstructing deals manually instead of processing clean invoice-ready records.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border bg-white p-5 shadow-sm sm:p-6" style={{ borderColor: "#bfdbfe" }}>
          <h2 className="text-base font-semibold" style={{ color: "#1e3a8a" }}>
            Growth Snapshot (From CRM Data)
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm" style={{ color: "#1e40af" }}>
            <li>Opportunities created grew from 12 (2022) to 228 (2026), a 19x increase.</li>
            <li>Customer base expanded from 1 (2022) to 87 cumulative active customers by 2026.</li>
            <li>New customer additions peaked in 2025 (39), then slowed in 2026 (11), while total demand remained high.</li>
          </ul>
        </section>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <ChartCard
            title="Opportunity Growth Over Time"
            subtitle="Yearly count of opportunities created (CRM)"
            takeaway="Opportunity volume has accelerated each year, increasing operational pressure on downstream invoicing and data quality."
          >
            <ChartContainer>
              <BarChart data={opportunityGrowthData} margin={{ top: 8, right: 16, left: 8, bottom: 20 }}>
                <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fill: colors.accent, fontSize: 12 }} />
                <YAxis
                  allowDecimals={false}
                  label={{
                    value: "Opportunities",
                    angle: -90,
                    position: "insideLeft",
                    fill: colors.subtleText,
                  }}
                  tick={{ fill: colors.subtleText, fontSize: 12 }}
                />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Bar dataKey="opportunities" fill={colors.secondary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </ChartCard>

          <ChartCard
            title="Customer Growth Over Time"
            subtitle="New customers per year vs cumulative customer base"
            takeaway="Customer growth and expanding account base outpaced process maturity, amplifying handoff and invoicing friction."
          >
            <ChartContainer>
              <BarChart data={customerGrowthData} margin={{ top: 8, right: 16, left: 8, bottom: 20 }}>
                <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fill: colors.accent, fontSize: 12 }} />
                <YAxis
                  allowDecimals={false}
                  label={{
                    value: "Customers",
                    angle: -90,
                    position: "insideLeft",
                    fill: colors.subtleText,
                  }}
                  tick={{ fill: colors.subtleText, fontSize: 12 }}
                />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="newCustomers" fill={colors.primary} radius={[4, 4, 0, 0]} name="New customers" />
                <Bar dataKey="totalCustomers" fill={colors.accent} radius={[4, 4, 0, 0]} name="Total customers" />
              </BarChart>
            </ChartContainer>
          </ChartCard>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <ChartCard
            title="Issue Frequency"
            subtitle="Most common invoice blockers identified in recent deals"
            takeaway="Billing contact and pricing errors drive most of the preventable invoice delays."
          >
            <ChartContainer>
              <BarChart
                data={issueFrequencyData}
                layout="vertical"
                margin={{ top: 8, right: 16, left: 48, bottom: 10 }}
              >
                <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  label={{
                    value: "Issue count",
                    position: "insideBottom",
                    offset: -4,
                    fill: colors.subtleText,
                  }}
                  tick={{ fill: colors.subtleText, fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="issue"
                  width={156}
                  tick={{ fill: colors.accent, fontSize: 12 }}
                />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Bar dataKey="count" fill={colors.primary} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </ChartCard>

          <ChartCard
            title="Workflow Drop-off"
            subtitle="Volume collapse from close to invoice-ready handoff"
            takeaway="Almost all closed deals fail to reach a clean handoff state, and disputes absorb the same volume that should have been invoiced cleanly."
          >
            <ChartContainer>
              <BarChart data={workflowDropoffData} margin={{ top: 8, right: 16, left: 8, bottom: 52 }}>
                <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" />
                <XAxis
                  dataKey="stage"
                  interval={0}
                  angle={-22}
                  textAnchor="end"
                  height={76}
                  tick={{ fill: colors.accent, fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  label={{
                    value: "Deals",
                    angle: -90,
                    position: "insideLeft",
                    fill: colors.subtleText,
                  }}
                  tick={{ fill: colors.subtleText, fontSize: 12 }}
                />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {workflowDropoffData.map((entry) => (
                    <Cell
                      key={entry.stage}
                      fill={entry.stage === "Disputed" ? colors.danger : colors.secondary}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </ChartCard>

          <ChartCard
            title="Field Coverage"
            subtitle="Structured capture versus notes-only and missing fields"
            takeaway="Required billing fields are predominantly missing or hidden in notes, leaving Finance without reliable structured inputs."
          >
            <ChartContainer>
              <BarChart data={fieldCoverageData} margin={{ top: 8, right: 16, left: 8, bottom: 22 }}>
                <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" />
                <XAxis dataKey="field" interval={0} tick={{ fill: colors.accent, fontSize: 12 }} />
                <YAxis
                  allowDecimals={false}
                  label={{
                    value: "Deals",
                    angle: -90,
                    position: "insideLeft",
                    fill: colors.subtleText,
                  }}
                  tick={{ fill: colors.subtleText, fontSize: 12 }}
                />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="structured" stackId="coverage" fill={colors.primary} name="Structured" />
                <Bar dataKey="notesOnly" stackId="coverage" fill={colors.warning} name="Notes only" />
                <Bar dataKey="missing" stackId="coverage" fill={colors.danger} name="Missing" />
              </BarChart>
            </ChartContainer>
          </ChartCard>

          <ChartCard
            title="Customer Disputes"
            subtitle="Distribution of dispute volume by customer"
            takeaway="Disputes are broad-based across accounts, with Great Lakes as the largest visible concentration of process failure."
          >
            <ChartContainer>
              <BarChart data={customerDisputesData} margin={{ top: 8, right: 16, left: 8, bottom: 16 }}>
                <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" />
                <XAxis dataKey="customer" interval={0} tick={{ fill: colors.accent, fontSize: 12 }} />
                <YAxis
                  allowDecimals={false}
                  label={{
                    value: "Issue count",
                    angle: -90,
                    position: "insideLeft",
                    fill: colors.subtleText,
                  }}
                  tick={{ fill: colors.subtleText, fontSize: 12 }}
                />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Bar dataKey="issues" fill={colors.primary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </ChartCard>

          <ChartCard
            className="xl:col-span-2"
            title="Manual Touchpoints After Close"
            subtitle="Post-sale work Finance must do before it can invoice"
            takeaway="Finance is spending repeated effort on lookup and reconstruction tasks instead of executing an automated invoice-ready flow."
          >
            <ChartContainer>
              <BarChart data={manualTouchpointsData} margin={{ top: 8, right: 16, left: 8, bottom: 54 }}>
                <CartesianGrid stroke={colors.grid} strokeDasharray="3 3" />
                <XAxis
                  dataKey="step"
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={76}
                  tick={{ fill: colors.accent, fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  label={{
                    value: "Manual occurrences",
                    angle: -90,
                    position: "insideLeft",
                    fill: colors.subtleText,
                  }}
                  tick={{ fill: colors.subtleText, fontSize: 12 }}
                />
                <Tooltip cursor={{ fill: "#f1f5f9" }} />
                <Bar dataKey="count" fill={colors.accent} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </ChartCard>
        </div>
      </div>
    </main>
  );
}
