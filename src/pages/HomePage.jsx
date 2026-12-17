import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarClock,
  Cpu,
  Layers,
  Mic2,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import DotGrid from '../components/reactbits/DotGrid';
import DecryptedText from '../components/reactbits/DecryptedText';
import GlitchText from '../components/reactbits/GlitchText';
import ElectricBorder from '../components/reactbits/ElectricBorder';
import {
  ICChipCard,
  LedIndicator,
  OscilloscopeWidget,
  PCBTraceDivider,
  SevenSegmentMetric,
} from '../components/electronics/PCBComponents';
import { DRAFT_DAYS, FEST_INFO } from '../data/festData';

const QUICK_ROUTES = [
  {
    code: 'MOD-01 // LECTURES',
    title: 'Lectures & Forums',
    accent: 'cyan',
    icon: Mic2,
    to: '/lectures',
    desc: 'Industry Keynote, IEEE IES Distinguished Lecturer Session, 5 Core Technical Sessions, Industrial Visit & Day 3 Forums.',
  },
  {
    code: 'MOD-02 // LABS',
    title: '4 Parallel Workshops',
    accent: 'amber',
    icon: Wrench,
    to: '/workshops',
    desc: 'Hands-on PLC & Automation, Industrial IoT & Edge Computing, Embedded Systems, and AI Predictive Maintenance.',
  },
  {
    code: 'MOD-03 // BUILD',
    title: 'Hackathon & Expo',
    accent: 'emerald',
    icon: Zap,
    to: '/hackathon',
    desc: 'Industrial Electronics Hackathon, Student Prototype Expo, 1-on-1 Expert Mentoring & Gala Networking Evening.',
  },
  {
    code: 'MOD-04 // TIMELINE',
    title: 'Event Schedule',
    accent: 'cyan',
    icon: CalendarClock,
    to: '/schedule',
    desc: 'Official minute-by-minute schedule & venue matrix — releasing nearing the fest start.',
  },
];

export default function HomePage() {
  const [activeDay, setActiveDay] = useState('day-1');
  const currentDay = DRAFT_DAYS.find((d) => d.id === activeDay) || DRAFT_DAYS[0];

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#1C2A3E] pcb-grid-bg">
        <DotGrid gap={30} proximity={120} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <LedIndicator label="IEEE SB NIT CALICUT" color="cyan" />
                <LedIndicator label={FEST_INFO.status} color="amber" pulse={false} />
              </div>

              <div className="mt-6">
                <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#00E5FF] sm:text-sm">
                  <DecryptedText text="IEEE INDUSTRIAL ELECTRONICS SOCIETY CONCLAVE" />
                </p>

                <h1 className="mt-2 font-display text-5xl font-bold tracking-wider text-[#E6F1FF] sm:text-7xl lg:text-8xl">
                  <GlitchText text={FEST_INFO.name} />
                </h1>

                <p className="mt-2 font-display text-xl font-semibold tracking-wide shiny-text sm:text-2xl">
                  {FEST_INFO.subtitle}
                </p>
                <p className="mt-1 font-mono-tech text-sm text-[#FFB020] sm:text-base">
                  // {FEST_INFO.tagline}
                </p>
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A7BBD4] sm:text-base">
                A 3-day flagship technical conclave uniting industrial automation, power electronics,
                embedded intelligence, and IEEE student leadership at{' '}
                <span className="font-semibold text-[#E6F1FF]">NIT Calicut</span>. Learn from
                distinguished lecturers, build on real hardware, and engineer tomorrow.
              </p>

              {/* Mobile-first CTA cluster */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/workshops"
                  className="ic-chamfer-sm inline-flex items-center justify-center gap-2 bg-[#00E5FF] px-6 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#05080F] shadow-[0_0_24px_rgba(0,229,255,0.35)] transition-transform hover:-translate-y-0.5 sm:w-auto"
                >
                  Explore Workshops
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/hackathon"
                  className="ic-chamfer-sm inline-flex items-center justify-center gap-2 border border-[#FFB020]/60 bg-[#FFB020]/10 px-6 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#FFB020] transition-colors hover:bg-[#FFB020]/20 sm:w-auto"
                >
                  Hackathon & Expo
                  <Zap className="h-4 w-4" />
                </Link>
                <Link
                  to="/schedule"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1C2A3E] bg-[#0B121D]/90 px-5 py-3.5 font-mono-tech text-xs uppercase tracking-wider text-[#B6C8DF] transition-colors hover:border-[#00E5FF]/40 hover:text-[#00E5FF] sm:w-auto"
                >
                  Schedule Status
                </Link>
              </div>
            </div>

            {/* Hero Right Electronics Telemetry Panel */}
            <div className="lg:col-span-5">
              <ElectricBorder variant="cyan" innerClassName="p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between border-b border-[#1C2A3E] pb-2.5">
                  <div className="flex items-center gap-2 font-mono-tech text-xs text-[#E6F1FF]">
                    <Cpu className="h-4 w-4 text-[#00E5FF]" />
                    <span>CONCLAVE_TELEMETRY</span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#00FF94]">
                    ● NITC_GRID_ONLINE
                  </span>
                </div>

                <OscilloscopeWidget />

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <SevenSegmentMetric
                    value="03"
                    label="Conclave Days"
                    sublabel="Learn • Build • Lead"
                    accent="cyan"
                  />
                  <SevenSegmentMetric
                    value="04"
                    label="Parallel Labs"
                    sublabel="Day 2 Workshops"
                    accent="amber"
                  />
                  <SevenSegmentMetric
                    value="05"
                    label="Tech Domains"
                    sublabel="Automation to Power"
                    accent="emerald"
                  />
                  <SevenSegmentMetric
                    value="EXPO"
                    label="Hack & Showcase"
                    sublabel="Hardware Prototypes"
                    accent="cyan"
                  />
                </div>
              </ElectricBorder>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* QUICK MODULE ROUTER */}
        <section aria-labelledby="modules-heading">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#00E5FF]">
                // SYSTEM_MODULES
              </span>
              <h2
                id="modules-heading"
                className="mt-1 font-display text-2xl font-bold text-[#E6F1FF] sm:text-3xl"
              >
                <DecryptedText text="Conclave Subsystems" />
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#7A92B0]">
              Select an IC module to inspect tracks & draft specifications
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ROUTES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link key={mod.to} to={mod.to} className="group block h-full">
                  <ICChipCard code={mod.code} accent={mod.accent} className="h-full">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C2A3E] bg-[#070B12] text-[#00E5FF] transition-colors group-hover:border-[#00E5FF]/50">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#E6F1FF] group-hover:text-[#00E5FF] transition-colors">
                          {mod.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#8FA8C8]">{mod.desc}</p>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#00E5FF]">
                        OPEN MODULE
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </ICChipCard>
                </Link>
              );
            })}
          </div>
        </section>

        <PCBTraceDivider label="DRAFT_EVENT_SCHEME // 3_DAY_BLUEPRINT" />

        {/* INTERACTIVE 3-DAY DRAFT EVENT SCHEME */}
        <section aria-labelledby="scheme-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FFB020]">
                // ARCHITECTURE_OVERVIEW
              </span>
              <h2
                id="scheme-heading"
                className="mt-1 font-display text-2xl font-bold text-[#E6F1FF] sm:text-3xl"
              >
                <DecryptedText text="Draft 3-Day Event Scheme" />
              </h2>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-[#FFB020]/30 bg-[#FFB020]/10 px-3 py-1 font-mono-tech text-[11px] text-[#FFB020]">
              <Sparkles className="h-3.5 w-3.5" />
              Draft Reference • Subject to Finalization
            </span>
          </div>

          {/* Mobile & Desktop Day Switcher Tabs */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {DRAFT_DAYS.map((dayObj) => {
              const isSelected = dayObj.id === activeDay;
              return (
                <button
                  key={dayObj.id}
                  type="button"
                  onClick={() => setActiveDay(dayObj.id)}
                  className={`ic-chamfer-sm text-left p-4 border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#00E5FF] bg-[#0F1B2D] shadow-[0_0_20px_rgba(0,229,255,0.12)]'
                      : 'border-[#1C2A3E] bg-[#0B121D]/70 hover:border-[#2C415E]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-[11px]">
                    <span className={isSelected ? 'text-[#00E5FF]' : 'text-[#6E86A3]'}>
                      {dayObj.day}
                    </span>
                    <span className="text-[#5E7694]">{dayObj.pinCode}</span>
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-[#E6F1FF]">
                    {dayObj.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[#8FA8C8]">Theme: {dayObj.theme}</div>
                </button>
              );
            })}
          </div>

          {/* Active Day Pinout Schematic */}
          <div className="mt-5 rounded-2xl border border-[#1C2A3E] bg-[#0A111C]/90 p-5 sm:p-7">
            <div className="flex flex-col gap-3 border-b border-[#1C2A3E] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#00E5FF]/15 px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#00E5FF]">
                    {currentDay.day}
                  </span>
                  <span className="font-mono-tech text-xs text-[#FFB020]">
                    THEME: {currentDay.theme.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#E6F1FF]">
                  {currentDay.title}
                </h3>
                <p className="mt-1 max-w-3xl text-sm text-[#9FB3CC]">{currentDay.summary}</p>
              </div>
              <Link
                to="/schedule"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[#1C2A3E] bg-[#070B12] px-4 py-2.5 font-mono-tech text-xs text-[#00E5FF] hover:border-[#00E5FF]/50"
              >
                <CalendarClock className="h-4 w-4" />
                Schedule Notice
              </Link>
            </div>

            <div className="mt-5 grid gap-3.5 md:grid-cols-2">
              {currentDay.items.map((item) => (
                <Link
                  key={item.code}
                  to={item.route}
                  className="group flex flex-col justify-between rounded-xl border border-[#182538] bg-[#070B12]/90 p-4 transition-all hover:border-[#00E5FF]/45 hover:bg-[#0D1726]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] font-semibold text-[#00E5FF]">
                        {item.code}
                      </span>
                      <span className="rounded border border-[#1C2A3E] bg-[#0B121D] px-2 py-0.5 font-mono-tech text-[10px] uppercase text-[#8FA8C8]">
                        {item.category}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-[#E6F1FF] group-hover:text-[#00E5FF] transition-colors">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8FA8C8]">{item.desc}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 font-mono-tech text-[11px] text-[#FFB020]">
                    Inspect track details
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <PCBTraceDivider label="HOST_UNIT // IEEE_SB_NITC" />

        {/* HOST & THEME CALLOUT */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ICChipCard code="HOST // NIT CALICUT" accent="cyan" showPins={false}>
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00629B]/60 bg-[#00629B]/20 text-[#00E5FF]">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#E6F1FF]">
                    Engineered by IEEE SB NIT Calicut
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9FB3CC]">
                    Designed around the ethos of the{' '}
                    <span className="text-[#E6F1FF] font-medium">
                      IEEE Industrial Electronics Society (IES)
                    </span>
                    , NEXORA bridges classroom theory and factory-floor engineering—connecting
                    student innovators, visiting industry delegates, and IEEE Student Branch
                    Chapters across three days of intensive technical exchange.
                  </p>
                </div>
              </div>
            </ICChipCard>
          </div>

          <div className="lg:col-span-5">
            <ICChipCard code="PALETTE // PCB_SPEC" accent="amber" showPins={false}>
              <h3 className="font-display text-lg font-bold text-[#E6F1FF]">
                Industrial Electronics Visual Identity
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8FA8C8]">
                Styled after matte-black solder-mask PCBs, IEEE electric cyan data buses, copper
                gold contact pads, and oscilloscope phosphor traces.
              </p>
              <div className="mt-4 grid grid-cols-4 gap-2 font-mono-tech text-[10px]">
                <div className="rounded border border-[#1C2A3E] bg-[#070B12] p-2 text-center">
                  <div className="mx-auto mb-1 h-4 w-full rounded bg-[#070B12] border border-[#2A3F5F]" />
                  #070B12
                </div>
                <div className="rounded border border-[#1C2A3E] bg-[#070B12] p-2 text-center">
                  <div className="mx-auto mb-1 h-4 w-full rounded bg-[#00E5FF]" />
                  #00E5FF
                </div>
                <div className="rounded border border-[#1C2A3E] bg-[#070B12] p-2 text-center">
                  <div className="mx-auto mb-1 h-4 w-full rounded bg-[#FFB020]" />
                  #FFB020
                </div>
                <div className="rounded border border-[#1C2A3E] bg-[#070B12] p-2 text-center">
                  <div className="mx-auto mb-1 h-4 w-full rounded bg-[#00FF94]" />
                  #00FF94
                </div>
              </div>
            </ICChipCard>
          </div>
        </section>
      </div>
    </div>
  );
}
