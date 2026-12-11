import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Cloud,
  Database,
  FileSpreadsheet,
  FileText,
  Filter,
  GraduationCap,
  LockKeyhole,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

const workflow = [
  {
    number: "01",
    icon: FileText,
    title: "Upload a result PDF",
    description:
      "A department result file is uploaded through the public analysis flow or the authenticated private flow.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    number: "02",
    icon: Server,
    title: "Parse and identify",
    description:
      "The API saves the upload, then the parser reads register numbers, subject codes, grades, department, batch, and scheme details.",
    color: "from-indigo-500 to-blue-500",
  },
  {
    number: "03",
    icon: Filter,
    title: "Validate and calculate",
    description:
      "Private analysis checks records against stored student-batch data. Subject-credit records are used to calculate each student's SGPA.",
    color: "from-violet-500 to-purple-500",
  },
  {
    number: "04",
    icon: Database,
    title: "Store structured results",
    description:
      "Processed records and upload metadata are saved in MongoDB, with separate collections for public and private analysis.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    number: "05",
    icon: BarChart3,
    title: "Explore and report",
    description:
      "The browser displays student and subject results, summary metrics, and charts. Reports can be generated as PDF, Excel, or HTML.",
    color: "from-orange-500 to-rose-500",
  },
];

const technologies = [
  {
    name: "React + TypeScript",
    detail: "Interactive, typed single-page application",
    icon: Workflow,
  },
  {
    name: "Vite",
    detail: "Frontend development and production builds",
    icon: Cloud,
  },
  {
    name: "FastAPI",
    detail: "Python API for uploads, analysis, and reports",
    icon: Server,
  },
  {
    name: "MongoDB",
    detail: "Student, subject-credit, and analysis records",
    icon: Database,
  },
  {
    name: "Recharts",
    detail: "Charts for academic performance insights",
    icon: BarChart3,
  },
  {
    name: "PDF and spreadsheet tools",
    detail: "Result parsing and downloadable reports",
    icon: FileSpreadsheet,
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
        {eyebrow}
      </p>
      <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      <p className="text-lg leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}

export function ProjectOverview() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-slate-900">
      <section className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute -right-20 top-48 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-10 sm:pt-14">
          <div className="mb-16 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
              <Brain aria-hidden="true" className="h-7 w-7 text-white" />
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight text-slate-900">
                ScoreSight
              </p>
              <p className="text-sm text-slate-500">KTU Result Analyzer</p>
            </div>
          </div>

          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700"
            >
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              An academic results analytics project
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mb-6 bg-gradient-to-r from-slate-950 via-blue-800 to-indigo-900 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl"
            >
              From result PDFs to meaningful insight
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl"
            >
              KTU Result Analyzer turns engineering examination result files
              into structured student records, academic performance summaries,
              visual analytics, and shareable reports.
            </motion.p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {["PDF result processing", "Student and subject insights", "Public and private analysis"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-5xl rounded-3xl border border-white/80 bg-white/75 p-6 shadow-xl shadow-blue-900/5 backdrop-blur sm:p-9">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <GraduationCap aria-hidden="true" className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">The project at a glance</h2>
                <p className="text-sm text-slate-500">
                  An end-to-end workflow for academic result analysis
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Input",
                  text: "KTU-style department result PDFs",
                  icon: FileText,
                  color: "bg-blue-100 text-blue-700",
                },
                {
                  title: "Processing",
                  text: "Parsing, validation, SGPA, and analytics",
                  icon: Workflow,
                  color: "bg-violet-100 text-violet-700",
                },
                {
                  title: "Output",
                  text: "Dashboards, student records, and reports",
                  icon: BarChart3,
                  color: "bg-emerald-100 text-emerald-700",
                },
              ].map(({ title, text, icon: Icon, color }, index) => (
                <div key={title} className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color}`}>
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="text-sm leading-snug text-slate-600">{text}</p>
                  </div>
                  {index < 2 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-5 w-5 shrink-0 text-slate-300 sm:block"
                    />
                  )}
                  {index < 2 && (
                    <ArrowDown
                      aria-hidden="true"
                      className="ml-auto h-5 w-5 shrink-0 text-slate-300 sm:hidden"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/70 px-6 py-20 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why it exists"
            title="Making result analysis less manual"
            description="Academic result data is valuable, but reviewing large PDF result sheets one student or subject at a time can be slow and difficult to summarize."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <motion.article
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50 to-orange-50 p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-rose-600 shadow-sm">
                <FileText aria-hidden="true" className="h-6 w-6" />
              </div>
              <h3 className="mb-4 text-2xl font-bold">The challenge</h3>
              <ul className="space-y-3 text-slate-700">
                {[
                  "Result details arrive in document formats rather than analysis-ready tables.",
                  "Manual counting and comparison can take time and make patterns harder to spot.",
                  "Departments need to understand outcomes across students, subjects, and batches.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
            <motion.article
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <Sparkles aria-hidden="true" className="h-6 w-6" />
              </div>
              <h3 className="mb-4 text-2xl font-bold">The approach</h3>
              <ul className="space-y-3 text-slate-700">
                {[
                  "Extract student identifiers, subject codes, and grades from supported result PDFs.",
                  "Enrich the extracted data with batch, scheme, and subject-credit information.",
                  "Present the processed data as summaries, charts, searchable records, and downloadable reports.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How it works"
            title="A clear path from upload to analysis"
            description="The frontend guides the user through uploading a file, while the backend processes it and returns structured results for the dashboard."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {workflow.map(({ number, icon: Icon, title, description, color }, index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                viewport={{ once: true }}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md`}>
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <p className="mb-2 text-xs font-bold tracking-[0.18em] text-blue-600">
                  STEP {number}
                </p>
                <h3 className="mb-3 text-lg font-bold text-slate-900">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{description}</p>
                {index < workflow.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-4 top-10 z-10 hidden h-7 w-7 rounded-full bg-white p-1 text-blue-500 shadow md:block lg:hidden"
                  />
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="System map"
            title="Follow the data through the system"
            description="Each layer has a distinct role: the browser collects a file, the API coordinates processing, and the database supplies and stores academic records."
          />
          <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-xl shadow-blue-900/5 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                End-to-end request flow
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600">
                <span className="rounded-full bg-blue-50 px-3 py-1.5">Frontend</span>
                <span className="rounded-full bg-violet-50 px-3 py-1.5">Backend</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1.5">Data</span>
              </div>
            </div>
            <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-stretch">
              {[
                {
                  title: "Result PDF",
                  subtitle: "Input file",
                  detail: "Department result with register numbers, subjects, and grades.",
                  icon: FileText,
                  theme: "border-blue-200 bg-blue-50 text-blue-700",
                  label: "01 · UPLOAD",
                },
                {
                  title: "React interface",
                  subtitle: "Browser",
                  detail: "Collects the file and department, then presents the returned analysis.",
                  icon: Workflow,
                  theme: "border-sky-200 bg-sky-50 text-sky-700",
                  label: "02 · FRONTEND",
                },
                {
                  title: "FastAPI",
                  subtitle: "Application API",
                  detail: "Receives the upload, assigns an ID, and starts the finalize step.",
                  icon: Server,
                  theme: "border-violet-200 bg-violet-50 text-violet-700",
                  label: "03 · API",
                },
                {
                  title: "Python pipeline",
                  subtitle: "Processing",
                  detail: "Parses results, detects batch and scheme, validates private records, and calculates SGPA.",
                  icon: Brain,
                  theme: "border-indigo-200 bg-indigo-50 text-indigo-700",
                  label: "04 · ANALYSIS",
                },
                {
                  title: "MongoDB",
                  subtitle: "Academic data",
                  detail: "Provides subject credits and stores processed results and upload metadata.",
                  icon: Database,
                  theme: "border-emerald-200 bg-emerald-50 text-emerald-700",
                  label: "05 · STORAGE",
                },
              ].map(({ title, subtitle, detail, icon: Icon, theme, label }, index) => (
                <div key={title} className="contents">
                  <article className="flex min-w-0 flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${theme}`}>
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="text-[10px] font-bold tracking-[0.12em] text-slate-400">
                        {label}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900">{title}</h3>
                    <p className="mt-1 text-xs font-semibold text-slate-500">{subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{detail}</p>
                  </article>
                  {index < 4 && (
                    <div className="flex shrink-0 items-center justify-center text-blue-500">
                      <ArrowRight aria-hidden="true" className="hidden h-5 w-5 lg:block" />
                      <ArrowDown aria-hidden="true" className="h-5 w-5 lg:hidden" />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/80 p-4">
                <Database aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <p className="text-sm leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900">Database inputs:</span>{" "}
                  subject-credit records support SGPA calculations; private analysis can also check stored student and batch data.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-orange-100 bg-orange-50/80 p-4">
                <BarChart3 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-orange-700" />
                <p className="text-sm leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900">Response to the browser:</span>{" "}
                  structured records and summary metrics power the results view, charts, and PDF, Excel, or HTML reports.
                </p>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
            Public and private analyses follow separate data paths. Private analysis adds authentication and student-batch validation before records are saved to its collection.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Inside the pipeline"
            title="What changes from file to insight"
            description="The same result moves through three useful forms: readable document content, normalized student data, and analysis views."
          />
          <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <article className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-lg shadow-blue-900/5">
              <div className="flex items-center justify-between border-b border-blue-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                    <FileText aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">Result document</p>
                    <p className="text-xs text-slate-500">PDF input</p>
                  </div>
                </div>
                <span className="rounded-full bg-blue-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                  Extract
                </span>
              </div>
              <div className="space-y-3 p-5">
                {[
                  ["REGISTER NO", "Read student identifier"],
                  ["COURSE CODE", "Identify each subject"],
                  ["GRADE", "Capture awarded grade"],
                  ["DEPARTMENT", "Use selected department"],
                ].map(([label, description]) => (
                  <div key={label} className="flex items-center justify-between gap-3 rounded-xl border border-blue-100 bg-white/80 px-3 py-2.5">
                    <span className="font-mono text-[10px] font-bold tracking-wide text-blue-700">{label}</span>
                    <span className="text-right text-xs text-slate-600">{description}</span>
                  </div>
                ))}
              </div>
            </article>

            <div className="flex items-center justify-center text-blue-500">
              <ArrowRight aria-hidden="true" className="hidden h-6 w-6 lg:block" />
              <ArrowDown aria-hidden="true" className="h-6 w-6 lg:hidden" />
            </div>

            <article className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white shadow-lg shadow-violet-900/5">
              <div className="flex items-center justify-between border-b border-violet-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white">
                    <Workflow aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">Structured record</p>
                    <p className="text-xs text-slate-500">Normalized student data</p>
                  </div>
                </div>
                <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-violet-700">
                  Enrich
                </span>
              </div>
              <div className="space-y-2 p-5">
                {[
                  ["reg_no", "Parsed register number"],
                  ["batch", "Inferred admission batch"],
                  ["scheme_year", "Detected scheme"],
                  ["subjects", "Subject codes + grades"],
                  ["SGPA", "Calculated using credits"],
                ].map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between gap-3 border-b border-violet-100 pb-2 last:border-0">
                    <code className="rounded bg-violet-100/80 px-2 py-1 text-xs font-semibold text-violet-800">{key}</code>
                    <span className="text-right text-xs text-slate-600">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mx-5 mb-5 rounded-xl border border-violet-100 bg-white px-3 py-2 text-xs leading-relaxed text-slate-600">
                Private mode additionally checks student and batch records before saving.
              </div>
            </article>

            <div className="flex items-center justify-center text-blue-500">
              <ArrowRight aria-hidden="true" className="hidden h-6 w-6 lg:block" />
              <ArrowDown aria-hidden="true" className="h-6 w-6 lg:hidden" />
            </div>

            <article className="overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white shadow-lg shadow-emerald-900/5">
              <div className="flex items-center justify-between border-b border-emerald-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
                    <BarChart3 aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">Analysis views</p>
                    <p className="text-xs text-slate-500">Calculated per upload</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                  Explore
                </span>
              </div>
              <div className="space-y-4 p-5">
                {[
                  ["Overall pass rate", "Students passing all subjects"],
                  ["SGPA summary", "Average, highest, and lowest"],
                  ["Subject outcomes", "Pass/fail counts and grades"],
                ].map(([label, description], index) => (
                  <div key={label} className="rounded-xl border border-emerald-100 bg-white p-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-800">{label}</span>
                      <span className="text-[10px] font-medium text-emerald-700">computed</span>
                    </div>
                    <div aria-hidden="true" className="mb-2 flex h-5 items-end gap-1">
                      {[45, 70, 55, 85, 62, 96, 74].map((height, barIndex) => (
                        <span
                          key={barIndex}
                          className={`flex-1 rounded-t-sm ${index === 1 ? "bg-violet-300" : "bg-emerald-300"}`}
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-500">{description}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
          <p className="mt-5 text-center text-xs text-slate-500">
            Chart bars are illustrative only; actual metrics and distributions are calculated from each processed result file.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What it delivers"
            title="More than a list of grades"
            description="Once records are structured, the application can surface patterns that are difficult to see in a raw result sheet."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Users,
                title: "Student performance",
                text: "Browse student records, grades, SGPA, batch, and department details.",
                tone: "text-blue-600 bg-blue-50",
              },
              {
                icon: BarChart3,
                title: "Overview metrics",
                text: "Review student totals, pass rate, average SGPA, and high and low SGPA.",
                tone: "text-violet-600 bg-violet-50",
              },
              {
                icon: GraduationCap,
                title: "Subject analysis",
                text: "Compare subject pass and fail counts and inspect grade distributions.",
                tone: "text-emerald-600 bg-emerald-50",
              },
              {
                icon: FileSpreadsheet,
                title: "Exportable reports",
                text: "Generate PDF, Excel, or HTML reports from processed analysis data.",
                tone: "text-orange-600 bg-orange-50",
              },
            ].map(({ icon: Icon, title, text, tone }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 p-6 transition-shadow hover:shadow-lg"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${tone}`}>
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Two analysis modes"
            title="Designed for open analysis and managed records"
            description="The project supports a public analysis route as well as account-based tools for institutions managing their own academic data."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-blue-100 bg-white p-8 shadow-lg shadow-blue-900/5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <Cloud aria-hidden="true" className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Public analysis</h3>
                  <p className="text-sm text-slate-500">Open result processing flow</p>
                </div>
              </div>
              <p className="mb-5 leading-relaxed text-slate-600">
                A user can submit a supported result PDF without signing in.
                Parsed student results are stored in the public analysis
                collection and returned for viewing and report generation.
              </p>
              <div className="flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-sm leading-relaxed text-slate-700">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                Public results are intentionally handled by a separate path from private records.
              </div>
            </article>
            <article className="rounded-3xl border border-indigo-100 bg-white p-8 shadow-lg shadow-indigo-900/5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                  <LockKeyhole aria-hidden="true" className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Private analysis and management</h3>
                  <p className="text-sm text-slate-500">Authenticated institutional tools</p>
                </div>
              </div>
              <p className="mb-5 leading-relaxed text-slate-600">
                Signed-in users can process private results, manage student and
                subject data, and explore dashboard views. Private processing
                checks extracted records against stored student-batch data.
              </p>
              <div className="flex items-start gap-3 rounded-xl bg-indigo-50 p-4 text-sm leading-relaxed text-slate-700">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" />
                Private analysis and report endpoints require authentication.
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Built with"
            title="A full-stack application"
            description="A TypeScript frontend presents the experience, while a Python backend handles result processing, persistence, authentication, and report generation."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map(({ name, detail, icon: Icon }) => (
              <div
                key={name}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
            <div className="mb-2 flex items-center gap-2 font-semibold">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              About AI features
            </div>
            The core result workflow is based on PDF parsing, configured subject
            credits, and calculated analytics. The application also includes
            an optional Gemini-powered chatbot feature; it is separate from
            the core result calculations.
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600">
              <Brain aria-hidden="true" className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold">ScoreSight</p>
              <p className="text-sm text-slate-400">KTU Result Analyzer project overview</p>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            Built to make academic result data easier to process, understand,
            and share.
          </p>
        </div>
      </footer>
    </main>
  );
}
