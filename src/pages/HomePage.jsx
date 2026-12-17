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
  PCBImageFrame,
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
    image: '/images/keynote-stage.jpg',
    imageAlt: 'Conference auditorium stage for keynotes and IEEE forums',
    camLabel: 'AUDITORIUM_01',
    desc: 'Keynote, IEEE IES Distinguished Lecturer, 5 technical sessions & Day 3 forums.',
  },
  {
    code: 'MOD-02 // LABS',
    title: '4 Parallel Workshops',
    accent: 'amber',
    icon: Wrench,
    to: '/workshops',
    image: '/images/embedded-workbench.jpg',
    imageAlt: 'Embedded microcontroller and breadboard workbench',
    camLabel: 'LAB_BENCH_02',
    desc: 'PLC & Automation, Industrial IoT & Edge, Embedded Systems, and AI Monitoring.',
  },
  {
    code: 'MOD-03 // BUILD',
    title: 'Hackathon & Expo',
    accent: 'emerald',
    icon: Zap,
    to: '/hackathon',
    image: '/images/hackathon-team.jpg',
    imageAlt: 'Engineering teams building projects at a hackathon',
    camLabel: 'HACK_FLOOR_03',
    desc: 'Industrial Hackathon, Prototype Expo, Expert Mentoring & Gala Dinner.',
  },
  {
    code: 'MOD-04 // TIMELINE',
    title: 'Event Schedule',
    accent: 'cyan',
    icon: CalendarClock,
    to: '/schedule',
    image: '/images/oscilloscope-power.jpg',
    imageAlt: 'Oscilloscope waveform telemetry monitor',
    camLabel: 'SYNC_TBD_04',
    desc: 'Minute-by-minute schedule & venue matrix — releasing nearing fest start.',
  },
];

export default function HomePage() {
  const [activeDay, setActiveDay] = useState('day-1');
  const currentDay = DRAFT_DAYS.find((d) => d.id === activeDay) || DRAFT_DAYS[0];

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#1C2A3E] pcb-grid-bg">
        {/* Subtle PCB Macro Background Image */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/hero-pcb.jpg"
            alt=""
            className="h-full w-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070B12]/70 via-[#070B12]/80 to-[#070B12]" />
        </div>

        <DotGrid gap={30} proximity={120} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <LedIndicator label="IEEE SB NIT CALICUT" color="cyan" />
                <LedIndicator label={FEST_INFO.status} color="amber" pulse={false} />
              </div>

              <div className="mt-5">
                <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00E5FF] sm:text-sm">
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

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A7BBD4] sm:text-base">
                Three days of industrial automation, power electronics, hands-on hardware workshops,
                and IEEE leadership at{' '}
                <span className="font-semibold text-[#E6F1FF]">NIT Calicut</span>.
              </p>

              {/* Mobile-first CTA cluster */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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

            {/* Hero Right Visual + Telemetry Panel */}
            <div className="lg:col-span-5">
              <ElectricBorder variant="cyan" innerClassName="p-3.5 sm:p-4">
                <div className="mb-3 flex items-center justify-between border-b border-[#1C2A3E] pb-2">
                  <div className="flex items-center gap-2 font-mono-tech text-xs text-[#E6F1FF]">
                    <Cpu className="h-4 w-4 text-[#00E5FF]" />
                    <span>CONCLAVE_HARDWARE_NODE</span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#00FF94]">
                    ● NITC_ONLINE
                  </span>
                </div>

                <PCBImageFrame
                  src="/images/hero-pcb.jpg"
                  alt="Macro printed circuit board with glowing cyan and amber traces"
                  camLabel="PCB_CORE // NEXORA_26"
                  aspectClass="aspect-[16/9]"
                  className="mb-3"
                />

                <OscilloscopeWidget />

                <div className="mt-3 grid grid-cols-2 gap-2.5">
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
                </div>
              </ElectricBorder>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* VISUAL CONCLAVE SUBSYSTEMS */}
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
                <DecryptedText text="Explore the Conclave" />
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#7A92B0]">
              Tap any module to view tracks & hardware specs
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ROUTES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link key={mod.to} to={mod.to} className="group block h-full">
                  <ICChipCard
                    code={mod.code}
                    accent={mod.accent}
                    image={mod.image}
                    imageAlt={mod.imageAlt}
                    camLabel={mod.camLabel}
                    className="h-full"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#1C2A3E] bg-[#070B12] text-[#00E5FF]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <h3 className="font-display text-lg font-bold text-[#E6F1FF] group-hover:text-[#00E5FF] transition-colors">
                            {mod.title}
                          </h3>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#8FA8C8] sm:text-sm">
                          {mod.desc}
                        </p>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#00E5FF]">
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
                  <div className="mt-0.5 text-xs text-[#8FA8C8]">{dayObj.theme}</div>
                </button>
              );
            })}
          </div>

          {/* Active Day Visual + Pinout Schematic */}
          <div className="mt-5 rounded-2xl border border-[#1C2A3E] bg-[#0A111C]/90 p-4 sm:p-6">
            <div className="grid gap-6 border-b border-[#1C2A3E] pb-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <PCBImageFrame
                  src={currentDay.image}
                  alt={currentDay.imageAlt}
                  camLabel={currentDay.camLabel}
                  aspectClass="aspect-[16/10]"
                />
              </div>
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#00E5FF]/15 px-2.5 py-0.5 font-mono-tech text-xs font-bold text-[#00E5FF]">
                    {currentDay.day}
                  </span>
                  <span className="font-mono-tech text-xs text-[#FFB020]">
                    THEME: {currentDay.theme.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#E6F1FF] sm:text-3xl">
                  {currentDay.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9FB3CC]">
                  {currentDay.summary}
                </p>
                <div className="mt-4">
                  <Link
                    to="/schedule"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1C2A3E] bg-[#070B12] px-4 py-2 font-mono-tech text-xs text-[#00E5FF] hover:border-[#00E5FF]/50"
                  >
                    <CalendarClock className="h-4 w-4" />
                    Schedule Notice
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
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
                    Inspect track
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <PCBTraceDivider label="HOST_UNIT // IEEE_SB_NITC" />

        {/* HOST & PALETTE CALLOUT */}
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
                    Built around the{' '}
                    <span className="font-medium text-[#E6F1FF]">
                      IEEE Industrial Electronics Society (IES)
                    </span>
                    , NEXORA brings students, industry delegates, and IEEE Student Branch Chapters
                    onto one hardware & innovation platform.
                  </p>
                </div>
              </div>
            </ICChipCard>
          </div>

          <div className="lg:col-span-5">
            <ICChipCard code="PALETTE // PCB_SPEC" accent="amber" showPins={false}>
              <h3 className="font-display text-lg font-bold text-[#E6F1FF]">
                Electronics PCB Palette
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8FA8C8]">
                Solder-mask obsidian, IEEE electric cyan traces, copper gold pads, and logic-high
                phosphor indicators.
              </p>
              <div className="mt-4 grid grid-cols-4 gap-2 font-mono-tech text-[10px]">
                <div className="rounded border border-[#1C2A3E] bg-[#070B12] p-2 text-center">
                  <div className="mx-auto mb-1 h-4 w-full rounded border border-[#2A3F5F] bg-[#070B12]" />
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
