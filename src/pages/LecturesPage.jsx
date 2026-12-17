import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Building2, Cpu, Mic2, Users, ArrowRight } from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import {
  ICChipCard,
  LedIndicator,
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
  { code: 'TS-01', name: 'Industrial Automation', spec: 'PLC / SCADA / Motion Control' },
  { code: 'TS-02', name: 'Smart Manufacturing', spec: 'Digital Twins / Industry 4.0' },
  { code: 'TS-03', name: 'Robotics', spec: 'Cobots / Actuation / Kinematics' },
  { code: 'TS-04', name: 'Cyber-Physical Systems', spec: 'Real-Time Feedback Loops' },
  { code: 'TS-05', name: 'Power Electronics', spec: 'Converters / Drives / Microgrids' },
];

export default function LecturesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? LECTURES_AND_FORUMS
      : LECTURES_AND_FORUMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-[#1C2A3E] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <LedIndicator label="DAY 1 & DAY 3 // LECTURE BUS" color="cyan" />
          <LedIndicator label="DRAFT SCHEME" color="amber" pulse={false} />
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#E6F1FF] sm:text-5xl">
          <DecryptedText text="Lectures, Technical Sessions & Forums" />
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#9FB3CC] sm:text-base">
          From the <span className="text-[#E6F1FF] font-medium">Day 1: Learn and Discover</span>{' '}
          keynotes, IEEE IES Distinguished Lecturer Session, and 5 core technical domains to the{' '}
          <span className="text-[#E6F1FF] font-medium">Day 3: Lead and Grow</span>{' '}
          industry–academia forums, IEEE IES SBC exchange, and valedictory awards.
        </p>
      </div>

      {/* 5 Technical Session Domain Pins */}
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FFB020]">
            // DAY_1_TECHNICAL_SESSION_PILLARS
          </span>
          <span className="font-mono-tech text-[11px] text-[#6E86A3]">5 CORE DOMAINS</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TECH_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="ic-chamfer-sm border border-[#1C2A3E] bg-[#0B121D] p-3.5 transition-colors hover:border-[#00E5FF]/45"
            >
              <div className="font-mono-tech text-[10px] text-[#00E5FF]">{pillar.code}</div>
              <div className="mt-1 font-display text-sm font-bold text-[#E6F1FF]">
                {pillar.name}
              </div>
              <div className="mt-1 font-mono-tech text-[10px] text-[#7A92B0]">{pillar.spec}</div>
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
            <ICChipCard key={item.id} code={`${item.id} // ${item.day.toUpperCase()}`} accent={item.accent}>
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8FA8C8]">
                      {item.tag}
                    </span>
                    <span className="rounded border border-[#1C2A3E] bg-[#070B12] px-2 py-0.5 font-mono-tech text-[10px] text-[#FFB020]">
                      {item.dayTheme}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1C2A3E] bg-[#070B12] text-[#00E5FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#E6F1FF]">
                        {item.title}
                      </h2>
                      <p className="mt-1 font-mono-tech text-xs text-[#6E86A3]">
                        Speaker / Lead: {item.speakerStatus}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#9FB3CC]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#182538] pt-4">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6E86A3]">
                    FOCUS_SIGNALS:
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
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
              </div>
            </ICChipCard>
          );
        })}
      </div>

      {/* Bottom Link Banner */}
      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#1C2A3E] bg-[#0B121D] p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-lg font-bold text-[#E6F1FF]">
            Looking for exact session timings & auditorium slots?
          </h3>
          <p className="mt-1 text-sm text-[#8FA8C8]">
            Speaker lineups and minute-by-minute timings will be published closer to the fest start.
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
