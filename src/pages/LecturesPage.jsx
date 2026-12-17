import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Building2, Cpu, Mic2, Users, ArrowRight } from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import {
  ICChipCard,
  LedIndicator,
  PCBImageFrame,
  PCBTraceDivider,
} from '../components/electronics/PCBComponents';
import { LECTURES_AND_FORUMS } from '../data/festData';

const CATEGORIES = [
  'All',
  'Keynotes & DL',
  'Technical Sessions',
  'Community & Field',
  'Forums & IEEE',
];

const TECH_PILLARS = [
  {
    code: 'TS-01',
    name: 'Industrial Automation',
    spec: 'PLC / SCADA / Motion',
    image: '/images/plc-automation.jpg',
    imageAlt: 'Industrial electrical control panel switchgear',
  },
  {
    code: 'TS-02',
    name: 'Smart Manufacturing',
    spec: 'Industry 4.0 / Twins',
    image: '/images/smart-manufacturing.jpg',
    imageAlt: 'Automated smart manufacturing production line',
  },
  {
    code: 'TS-03',
    name: 'Robotics',
    spec: 'Cobots / Actuators',
    image: '/images/industrial-robot.jpg',
    imageAlt: 'Industrial robotic arm',
  },
  {
    code: 'TS-04',
    name: 'Cyber-Physical Systems',
    spec: 'Edge Feedback Loops',
    image: '/images/iiot-edge.jpg',
    imageAlt: 'Edge computing servers and data network',
  },
  {
    code: 'TS-05',
    name: 'Power Electronics',
    spec: 'Converters / Drives',
    image: '/images/oscilloscope-power.jpg',
    imageAlt: 'Oscilloscope measuring power waveforms',
  },
];

export default function LecturesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? LECTURES_AND_FORUMS
      : LECTURES_AND_FORUMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-[#1C2A3E] pb-7">
        <div className="flex flex-wrap items-center gap-2">
          <LedIndicator label="DAY 1 & DAY 3 // LECTURE BUS" color="cyan" />
          <LedIndicator label="DRAFT SCHEME" color="amber" pulse={false} />
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#E6F1FF] sm:text-5xl">
          <DecryptedText text="Lectures, Technical Sessions & Forums" />
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#9FB3CC] sm:text-base">
          Keynotes, IEEE IES Distinguished Lecturer insights, 5 technical domains, industrial
          visits, and Day 3 community leadership forums.
        </p>
      </div>

      {/* 5 Technical Session Domain Visual Cards */}
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FFB020]">
            // DAY_1_TECHNICAL_SESSION_PILLARS
          </span>
          <span className="font-mono-tech text-[11px] text-[#6E86A3]">5 CORE DOMAINS</span>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {TECH_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="group overflow-hidden rounded-xl border border-[#1C2A3E] bg-[#0B121D] transition-colors hover:border-[#00E5FF]/45"
            >
              <PCBImageFrame
                src={pillar.image}
                alt={pillar.imageAlt}
                camLabel={pillar.code}
                aspectClass="aspect-[16/10]"
                className="rounded-none border-0 border-b border-[#1C2A3E]"
              />
              <div className="p-3">
                <div className="font-display text-sm font-bold text-[#E6F1FF] group-hover:text-[#00E5FF] transition-colors">
                  {pillar.name}
                </div>
                <div className="mt-0.5 font-mono-tech text-[10px] text-[#7A92B0]">
                  {pillar.spec}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PCBTraceDivider label="SESSION_FILTER_MATRIX" />

      {/* Category Filter Chips */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg border px-3.5 py-2 font-mono-tech text-xs transition-all cursor-pointer ${
                active
                  ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.18)]'
                  : 'border-[#1C2A3E] bg-[#0B121D] text-[#8FA8C8] hover:border-[#2C415E] hover:text-[#E6F1FF]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Lectures & Forums Grid */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {filtered.map((item) => {
          const Icon =
            item.category === 'Keynotes & DL'
              ? Mic2
              : item.category === 'Technical Sessions'
                ? Cpu
                : item.category === 'Community & Field'
                  ? Building2
                  : item.id === 'FRM-05'
                    ? Award
                    : Users;

          return (
            <ICChipCard
              key={item.id}
              code={`${item.id} // ${item.day.toUpperCase()}`}
              accent={item.accent}
              image={item.image}
              imageAlt={item.imageAlt}
              camLabel={item.tag}
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1C2A3E] bg-[#070B12] text-[#00E5FF]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase text-[#FFB020]">
                        {item.dayTheme}
                      </span>
                      <h2 className="font-display text-xl font-bold text-[#E6F1FF]">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 font-mono-tech text-[11px] text-[#6E86A3]">
                        {item.speakerStatus}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#9FB3CC]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#182538] pt-3.5">
                  {item.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-[#1C2A3E] bg-[#070B12] px-2.5 py-1 font-mono-tech text-[11px] text-[#B6C8DF]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </ICChipCard>
          );
        })}
      </div>

      {/* Bottom Link Banner */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#1C2A3E] bg-[#0B121D] p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h3 className="font-display text-lg font-bold text-[#E6F1FF]">
            Looking for exact session timings & auditorium slots?
          </h3>
          <p className="mt-1 text-sm text-[#8FA8C8]">
            Speaker lineups and minute-by-minute timings will be released nearing the fest start.
          </p>
        </div>
        <Link
          to="/schedule"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#00E5FF]/50 bg-[#00E5FF]/10 px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#00E5FF] hover:bg-[#00E5FF]/20"
        >
          View Schedule Page
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
