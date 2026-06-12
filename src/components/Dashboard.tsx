import { motion } from 'motion/react';
import {
  Archive,
  ArchiveX,
  CheckCircle2,
  Download,
  Eye,
  Inbox,
  MessageSquare,
  MoreHorizontal,
  Package,
  Paperclip,
  Plus,
  Printer,
  Search,
  Sparkles,
  Trash2,
  Wrench,
} from 'lucide-react';

/* ------------------------------------------------------------------
 * Job Status Dashboard — presentational mockup of the FARC pipeline.
 * Exposed to AT as a single labelled image; nothing inside is
 * focusable or semantic. All "controls" are styled divs by design.
 * ------------------------------------------------------------------ */

const SIDEBAR_ITEMS = [
  { icon: Inbox, label: 'Active Jobs', count: 4, active: true },
  { icon: Eye, label: 'In Review', count: 2 },
  { icon: Printer, label: 'Printing', count: 1 },
  { icon: Wrench, label: 'Post-Processing', count: 3 },
  { icon: Package, label: 'Ready to Ship', count: 2 },
  { icon: CheckCircle2, label: 'Completed' },
  { icon: ArchiveX, label: 'Archived' },
];

const MATERIALS = [
  { label: 'PLA', color: '#00d2ff' },
  { label: 'ABS', color: '#A4F4FD' },
  { label: 'Resin', color: '#f59e0b' },
  { label: 'Nylon', color: '#10b981' },
];

const JOBS = [
  {
    client: 'Aero Components',
    file: 'bracket_v3.stl',
    material: 'PLA+',
    time: '9:41 AM',
    active: true,
    unread: true,
  },
  {
    client: 'Jamie Reeves',
    file: 'dental_crown_x4.stl',
    material: 'Resin',
    time: '8:12 AM',
    unread: true,
  },
  { client: 'Structural Concepts', file: 'column_base.stl', material: 'ABS', time: 'Yesterday' },
  { client: 'NovaMed', file: 'surgical_guide_L.stl', material: 'Nylon', time: 'Yesterday' },
  { client: 'Greenfield Arch.', file: 'facade_panel_01.stl', material: 'PLA', time: 'Mon' },
  { client: 'Prototech Eng.', file: 'housing_rev2.stl', material: 'Metal', time: 'Mon' },
];

const READER_PARAGRAPHS = [
  'Hi FARC team,',
  'Please find attached the latest revision of our aerospace bracket assembly. The tolerances have been updated per your feedback from the last run.',
  'We require 6× units in PLA+ White, standard infill 40%, 0.2mm layer height. Deadline is Friday EOD.',
  'Let us know if you need anything else.',
  '— Aero Components Engineering',
];

export default function Dashboard() {
  return (
    <section id="services" className="scroll-mt-24 px-6 py-16 md:py-24" aria-labelledby="dashboard-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="dashboard-heading" className="sr-only">
          The FARC job pipeline, at a glance
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          role="img"
          aria-label="Mockup of the FARC job dashboard: a sidebar of pipeline stages, a searchable job list, and an open job from Aero Components with an AI print summary."
          className="liquid-glass overflow-hidden"
        >
          <div aria-hidden="true">
            {/* Traffic-light titlebar */}
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs font-medium text-white/50">FARC — Job Dashboard</span>
            </div>

            <div className="grid grid-cols-12">
              {/* Sidebar */}
              <div className="hidden flex-col gap-1 border-r border-white/10 p-4 lg:col-span-3 lg:flex">
                <div className="mb-3 flex items-center justify-center gap-2 rounded-xl bg-[#3D81E3] px-4 py-2.5 text-sm font-semibold text-white">
                  <Plus className="h-4 w-4" />
                  New Print Job
                </div>
                {SIDEBAR_ITEMS.map(({ icon: Icon, label, count, active }) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
                      active ? 'bg-white/10 font-semibold text-white' : 'text-white/60'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      {label}
                    </span>
                    {count !== undefined ? (
                      <span className="text-xs text-white/45">{count}</span>
                    ) : null}
                  </div>
                ))}
                <p className="mt-5 px-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/40">
                  Materials
                </p>
                <div className="mt-1 flex flex-col gap-1">
                  {MATERIALS.map(({ label, color }) => (
                    <div key={label} className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-white/60">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Job list */}
              <div className="hidden border-r border-white/10 md:col-span-5 md:block lg:col-span-4">
                <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3 text-sm text-white/45">
                  <Search className="h-4 w-4" />
                  Search jobs…
                </div>
                <div className="flex flex-col">
                  {JOBS.map((job) => (
                    <div
                      key={job.file}
                      className={`flex flex-col gap-1 border-b border-white/5 px-4 py-3.5 ${
                        job.active ? 'bg-white/[0.08]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`flex items-center gap-2 text-sm ${job.unread ? 'font-semibold text-white' : 'text-white/75'}`}>
                          {job.unread ? <span className="h-1.5 w-1.5 rounded-full bg-[#00d2ff]" /> : null}
                          {job.client}
                        </span>
                        <span className="text-xs text-white/40">{job.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/55">{job.file}</span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[0.65rem] text-white/55">
                          {job.material}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reader panel */}
              <div className="col-span-12 md:col-span-7 lg:col-span-5">
                <div className="flex items-center gap-4 border-b border-white/10 px-5 py-3 text-white/55">
                  <MessageSquare className="h-4 w-4" />
                  <Download className="h-4 w-4" />
                  <Archive className="h-4 w-4" />
                  <Trash2 className="h-4 w-4" />
                  <MoreHorizontal className="ml-auto h-4 w-4" />
                </div>

                <div className="p-5">
                  <p className="text-sm font-semibold text-white">bracket_v3.stl — Aero Components</p>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#00d2ff] to-[#0B2551] text-sm font-bold text-white">
                      A
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs text-white/55">Submitted · 9:41 AM</span>
                    </div>
                    <span className="ml-auto rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[0.65rem] font-medium text-white/65">
                      PLA+
                    </span>
                  </div>

                  {/* AI summary card */}
                  <div className="mt-4 rounded-xl border border-[#A4F4FD]/20 bg-[#A4F4FD]/[0.06] p-3.5">
                    <p className="flex items-center gap-2 text-xs font-semibold text-[#A4F4FD]">
                      <Sparkles className="h-3.5 w-3.5" />
                      AI Summary
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                      3 parts detected. Estimated print time: 4h 12m. Material: PLA+ White. No geometry
                      errors found. Slicing ready.
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2.5">
                    {READER_PARAGRAPHS.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)} className="text-[0.8125rem] leading-relaxed text-white/65">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-white/70">
                    <Paperclip className="h-3.5 w-3.5" />
                    bracket_v3.stl
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
