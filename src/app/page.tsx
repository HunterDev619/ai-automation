"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type RoiInputs = {
  employees: number;
  revenue: number;
  taskProfile: string;
};

type RoiResult = {
  automationPercent: number;
  yearlySavings: number;
  recommendedServices: string[];
};

const taskProfiles: { value: string; label: string }[] = [
  { value: "support", label: "Customer support & success" },
  { value: "operations", label: "Back‑office & operations" },
  { value: "sales", label: "Outbound & sales" },
  { value: "marketing", label: "Content & marketing" },
  { value: "mixed", label: "Mixed knowledge work" },
];

function calculateRoi(inputs: RoiInputs): RoiResult | null {
  const { employees, revenue, taskProfile } = inputs;
  if (!employees || !revenue || !taskProfile) return null;

  const baseAutomation =
    taskProfile === "support" || taskProfile === "operations"
      ? 0.5
      : taskProfile === "sales" || taskProfile === "marketing"
      ? 0.4
      : 0.35;

  const automationPercent = Math.min(0.65, Math.max(0.2, baseAutomation));

  const revenuePerEmployee = revenue / employees;
  const savingsPerEmployee = revenuePerEmployee * 0.18 * automationPercent;
  const yearlySavings = savingsPerEmployee * employees;

  const recommendedServices: string[] = [];

  if (taskProfile === "support" || taskProfile === "operations" || taskProfile === "mixed") {
    recommendedServices.push("AI Support & Intake Agents");
  }
  if (taskProfile === "sales" || taskProfile === "marketing" || taskProfile === "mixed") {
    recommendedServices.push("AI SDR & Revenue Automation");
  }
  recommendedServices.push("Workflow & System Integrations");
  recommendedServices.push("Agent Guardrails & Monitoring");

  return {
    automationPercent: Math.round(automationPercent * 100),
    yearlySavings: Math.round(yearlySavings / 1000) * 1000,
    recommendedServices,
  };
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Home() {
  const [employees, setEmployees] = useState<string>("");
  const [revenue, setRevenue] = useState<string>("");
  const [taskProfile, setTaskProfile] = useState<string>("");

  const parsedInputs: RoiInputs = {
    employees: Number(employees.replace(/[^0-9]/g, "")) || 0,
    revenue: Number(revenue.replace(/[^0-9]/g, "")) || 0,
    taskProfile,
  };

  const roi = useMemo(() => calculateRoi(parsedInputs), [parsedInputs]);

  return (
    <div className="min-h-screen bg-[#020616] text-slate-50">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-b from-slate-900 via-slate-950 to-black" />
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_60%)]" />

      <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-24 pt-10 md:px-8 md:pt-16">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid gap-10 border-b border-white/10 pb-14 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)] md:pb-20"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-white/5 px-3 py-1 text-xs text-blue-200 shadow-[0_0_40px_rgba(59,130,246,0.35)] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              AI Automation & Cybersecurity Agency
            </div>
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              We install{" "}
              <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                AI agents
              </span>{" "}
              inside your business.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
              Automate support, operations, and revenue workflows in weeks, not quarters. We design,
              build, and deploy production‑ready AI systems that compound every month.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#offer"
                className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-2.5 text-sm font-medium text-slate-950 shadow-[0_0_40px_rgba(56,189,248,0.75)] transition hover:bg-sky-300"
              >
                Book a strategy call
              </a>
              <a
                href="#calculator"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-slate-100/80 hover:border-white/30 hover:bg-white/5"
              >
                Run your AI ROI
              </a>
            </div>
            <div className="flex flex-wrap gap-6 text-[11px] text-slate-400 md:text-xs">
              <div>
                <div className="font-medium text-slate-100">For founders & operators</div>
                <div>We work directly with leadership to redesign workflows around AI.</div>
              </div>
              <div>
                <div className="font-medium text-slate-100">Secure by design</div>
                <div>Cyber experts ensure your new AI stack is auditable and compliant.</div>
              </div>
            </div>
          </div>

          {/* Impact section */}
          <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-[0_18px_80px_rgba(15,23,42,0.9)] backdrop-blur">
            <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
              AI is already replacing work
            </div>
            <div className="grid gap-3 text-xs md:grid-cols-3">
              <div className="rounded-2xl bg-slate-900/70 p-3">
                <div className="text-[10px] text-slate-400">Automatable tasks</div>
                <div className="mt-1 text-2xl font-semibold text-sky-300">47%</div>
                <div className="mt-1 text-[10px] text-slate-400">
                  of business tasks can be automated with today’s AI.
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900/70 p-3">
                <div className="text-[10px] text-slate-400">Growth advantage</div>
                <div className="mt-1 text-2xl font-semibold text-sky-300">3×</div>
                <div className="mt-1 text-[10px] text-slate-400">
                  faster growth for companies deploying AI across teams.
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900/70 p-3">
                <div className="text-[10px] text-slate-400">Competitive reality</div>
                <div className="mt-1 text-2xl font-semibold text-sky-300">Now</div>
                <div className="mt-1 text-[10px] text-slate-400">
                  Your competitors are already experimenting. We help you leapfrog them.
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-sky-500/25 bg-gradient-to-r from-sky-500/10 via-blue-500/5 to-indigo-500/15 p-3 text-xs text-slate-100">
              <p className="font-medium text-sky-200">
                We install AI inside your business—securely, measurably, and aligned with your goals.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Services */}
        <section
          id="services"
          className="border-b border-white/10 pb-14 pt-12 md:pb-20 md:pt-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-medium tracking-tight text-slate-50 md:text-xl">
                AI services that actually ship
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 md:text-[15px]">
                We design, build, and maintain real AI systems—not just one‑off chatbots. Every project
                is tied to a business metric.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-200 shadow-[0_16px_50px_rgba(15,23,42,0.8)]">
              <h3 className="text-[15px] font-semibold text-slate-50">
                AI Support & Intake Agents
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                24/7 support, triage, and routing across chat, email, and voice—fully integrated with
                your tools.
              </p>
            </div>
            <div className="flex flex-col rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-200 shadow-[0_16px_50px_rgba(15,23,42,0.8)]">
              <h3 className="text-[15px] font-semibold text-slate-50">
                Workflow & System Automation
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Connect CRMs, ticketing, billing, and internal tools into end‑to‑end automated
                workflows.
              </p>
            </div>
            <div className="flex flex-col rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-200 shadow-[0_16px_50px_rgba(15,23,42,0.8)]">
              <h3 className="text-[15px] font-semibold text-slate-50">
                AI SDR & Revenue Engines
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Multi‑channel outreach, follow‑ups, and qualification systems that book meetings while
                your team sleeps.
              </p>
            </div>
            <div className="flex flex-col rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-200 shadow-[0_16px_50px_rgba(15,23,42,0.8)]">
              <h3 className="text-[15px] font-semibold text-slate-50">
                Guardrails, Monitoring & Security
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                Cyber‑grade policies, audit trails, and observability so your AI operates safely in
                production.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="border-b border-white/10 pb-14 pt-12 md:pb-20 md:pt-16"
        >
          <div className="mb-6">
            <h2 className="text-lg font-medium tracking-tight text-slate-50 md:text-xl">
              How we work together
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 md:text-[15px]">
              A simple 3‑step process that takes you from \"AI sounds nice\" to live, monitored systems
              running in production.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:flex-row md:items-stretch">
            {[
              {
                step: "01",
                title: "Audit",
                body: "We analyze where AI can be implemented across your support, operations, and revenue workflows.",
              },
              {
                step: "02",
                title: "Build",
                body: "We design, prototype, and build AI systems tailored to your stack and constraints.",
              },
              {
                step: "03",
                title: "Deploy",
                body: "We integrate into your tools, set up monitoring, and train your team to operate the new systems.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex-1 rounded-3xl border border-white/10 bg-slate-950/70 p-5 text-sm text-slate-200"
              >
                <div className="text-xs font-medium text-sky-300">{item.step}</div>
                <h3 className="mt-1 text-[15px] font-semibold text-slate-50">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-300">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Demo / Video placeholder */}
        <section
          id="demo"
          className="border-b border-white/10 pb-14 pt-12 md:pb-20 md:pt-16"
        >
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div>
              <h2 className="text-lg font-medium tracking-tight text-slate-50 md:text-xl">
                See AI agents in action
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300 md:text-[15px]">
                We’ll walk you through live examples of agents handling support tickets, triaging
                incidents, and orchestrating workflows across tools you already use.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-xs text-slate-300">
              <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Demo video
              </div>
              <div className="aspect-video w-full rounded-2xl bg-slate-900/80" />
              <p className="mt-2 text-[11px] text-slate-400">
                Embed Loom or Vimeo demo here once the client provides URLs.
              </p>
            </div>
          </div>
        </section>

        {/* Industry social proof */}
        <section
          id="industries"
          className="border-b border-white/10 pb-14 pt-12 md:pb-20 md:pt-16"
        >
          <div className="mb-6">
            <h2 className="text-lg font-medium tracking-tight text-slate-50 md:text-xl">
              Industries already winning with AI
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 md:text-[15px]">
              We specialize in high‑leverage use‑cases for modern businesses.
            </p>
          </div>
          <div className="grid gap-4 text-sm text-slate-200 md:grid-cols-4">
            {[
              "E‑commerce brands",
              "Agencies & studios",
              "SaaS companies",
              "Local & service businesses",
            ].map((label) => (
              <div
                key={label}
                className="flex items-center justify-center rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-6 text-center text-xs font-medium text-slate-100"
              >
                {label}
              </div>
            ))}
          </div>
        </section>

        {/* ROI Calculator */}
        <section
          id="calculator"
          className="border-b border-white/10 pb-14 pt-12 md:pb-20 md:pt-16"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-medium tracking-tight text-slate-50 md:text-xl">
                AI ROI Calculator
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 md:text-[15px]">
                Estimate how much work you can automate and what that translates to in yearly savings.
                No backend—everything runs in your browser.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)]">
            <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-sm text-slate-200 shadow-[0_18px_80px_rgba(15,23,42,0.9)]">
              <div className="space-y-1.5">
                <label htmlFor="employees" className="text-xs font-medium text-slate-200">
                  Number of employees
                </label>
                <input
                  id="employees"
                  inputMode="numeric"
                  value={employees}
                  onChange={(event) => setEmployees(event.target.value)}
                  placeholder="e.g. 40"
                  className="h-9 w-full rounded-full border border-white/15 bg-slate-950/70 px-3 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/35"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="revenue" className="text-xs font-medium text-slate-200">
                  Annual revenue (USD)
                </label>
                <input
                  id="revenue"
                  inputMode="numeric"
                  value={revenue}
                  onChange={(event) => setRevenue(event.target.value)}
                  placeholder="e.g. 3,000,000"
                  className="h-9 w-full rounded-full border border-white/15 bg-slate-950/70 px-3 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/35"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="tasks" className="text-xs font-medium text-slate-200">
                  Main tasks or processes
                </label>
                <select
                  id="tasks"
                  value={taskProfile}
                  onChange={(event) => setTaskProfile(event.target.value)}
                  className="h-9 w-full rounded-full border border-white/15 bg-slate-950/70 px-3 text-xs text-slate-50 outline-none ring-0 transition focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/35"
                >
                  <option value="">Select a profile</option>
                  {taskProfiles.map((profile) => (
                    <option key={profile.value} value={profile.value}>
                      {profile.label}
                    </option>
                  ))}
                </select>
              </div>
              <p className="pt-2 text-[11px] text-slate-500">
                This is a directional model to spark conversation—not a financial guarantee. We’ll
                build a tailored projection during your strategy call.
              </p>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{
                  opacity: roi ? 1 : 0.4,
                  y: 0,
                }}
                transition={{ duration: 0.4 }}
                className="h-full rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-sm text-slate-200 shadow-[0_18px_80px_rgba(15,23,42,0.9)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      Your AI impact
                    </div>
                    <p className="mt-1 text-xs text-slate-300">
                      Fill in the fields to see your estimated impact.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 text-xs md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                    <div className="text-[10px] text-slate-400">% of work automated</div>
                    <div className="mt-2 text-3xl font-semibold text-sky-300">
                      {roi ? `${roi.automationPercent}%` : "—"}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                    <div className="text-[10px] text-slate-400">Estimated yearly savings</div>
                    <div className="mt-2 text-2xl font-semibold text-sky-300">
                      {roi ? formatCurrency(roi.yearlySavings) : "—"}
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-sky-500/25 bg-gradient-to-r from-sky-500/10 via-blue-500/5 to-indigo-500/15 p-4 text-xs text-slate-100">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-sky-300">
                    Recommended services
                  </div>
                  {roi ? (
                    <ul className="mt-2 space-y-1.5">
                      {roi.recommendedServices.map((service) => (
                        <li key={service} className="flex items-start gap-2 text-[11px]">
                          <span className="mt-[5px] h-1.5 w-1.5 rounded-full bg-sky-300" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-[11px] text-slate-200">
                      Once you enter your numbers, we’ll suggest the AI services that fit your situation
                      best.
                    </p>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Offer / Lead capture */}
        <section
          id="offer"
          className="pt-12 md:pt-16"
        >
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)]">
            <div>
              <h2 className="text-lg font-medium tracking-tight text-slate-50 md:text-xl">
                Get your AI systems blueprint
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300 md:text-[15px]">
                In one call, we’ll identify your fastest‑moving AI opportunities and outline a concrete
                implementation plan, including security and governance.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-slate-300 md:text-[13px]">
                <li>• 45‑minute strategy call with an AI architect.</li>
                <li>• Custom AI impact and savings snapshot for your business.</li>
                <li>• Clear next steps—whether we work together or not.</li>
              </ul>
            </div>

            <form className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/85 p-5 text-sm text-slate-200 shadow-[0_18px_80px_rgba(15,23,42,0.9)]">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-medium text-slate-200">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    className="h-9 w-full rounded-full border border-white/15 bg-slate-950/70 px-3 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/35"
                    placeholder="Alex Rivera"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-medium text-slate-200">
                    Work email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="h-9 w-full rounded-full border border-white/15 bg-slate-950/70 px-3 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/35"
                    placeholder="alex@company.com"
                    required
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="company" className="text-xs font-medium text-slate-200">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    className="h-9 w-full rounded-full border border-white/15 bg-slate-950/70 px-3 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/35"
                    placeholder="Acme Inc."
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="website" className="text-xs font-medium text-slate-200">
                    Website
                  </label>
                  <input
                    id="website"
                    name="website"
                    className="h-9 w-full rounded-full border border-white/15 bg-slate-950/70 px-3 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/35"
                    placeholder="https://"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="context" className="text-xs font-medium text-slate-200">
                  What would you like to automate first?
                </label>
                <textarea
                  id="context"
                  name="context"
                  rows={4}
                  className="w-full resize-none rounded-2xl border border-white/15 bg-slate-950/70 px-3 py-2 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-500/35"
                  placeholder="Support, operations, revenue, or something else..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-sky-400 px-4 py-2.5 text-xs font-medium text-slate-950 shadow-[0_0_40px_rgba(56,189,248,0.75)] transition hover:bg-sky-300"
              >
                Request my AI blueprint
              </button>
              <p className="text-[10px] text-slate-500">
                Forms can be wired to Resend or Nodemailer for email delivery. We’ll only use your
                details to respond to this inquiry.
              </p>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
