import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Cpu, CircuitBoard, Radio, BrainCircuit, ArrowRight } from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import {
  ICChipCard,
  LedIndicator,
  PCBTraceDivider,
} from '../components/electronics/PCBComponents';
import { WORKSHOPS } from '../data/festData';

const ICONS = {
  'WK-01': CircuitBoard,
  'WK-02': Radio,
  'WK-03': Cpu,
  'WK-04': BrainCircuit,
};

export default function WorkshopsPage() {
  const [selectedId, setSelectedId] = useState('WK-01');
  const activeWorkshop = WORKSHOPS.find((w) => w.id === selectedId) || WORKSHOPS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#1C2A3E] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <LedIndicator label="DAY 2 // HANDS-ON INDUSTRIAL INTELLIGENCE" color="amber" />
          <LedIndicator label="4 PARALLEL HARDWARE TRACKS" color="cyan" pulse={false} />
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#E6F1FF] sm:text-5xl">
          <DecryptedText text="Parallel Hands-on Workshops" />
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#9FB3CC] sm:text-base">
          On <span className="text-[#E6F1FF] font-medium">Day 2: Build and Innovate</span>, NEXORA
          runs four intensive, lab-bench workshops in parallel. Participants choose one deep-dive
          hardware track and work directly with industrial kits, edge nodes, and embedded toolchains.
        </p>
      </div>

      {/* 4 Workshop IC Cards */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {WORKSHOPS.map((wk) => {
          const Icon = ICONS[wk.id] || Cpu;
          const isInspected = wk.id === selectedId;
          return (
            <ICChipCard key={wk.id} code={wk.icPackage} accent={wk.accent}>
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] text-[#00FF94]">
                      {wk.day}
                    </span>
                    <span className="rounded border border-[#1C2A3E] bg-[#070B12] px-2 py-0.5 font-mono-tech text-[10px] text-[#FFB020]">
                      {wk.voltageSpec}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#1C2A3E] bg-[#070B12] text-[#00E5FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#E6F1FF] sm:text-2xl">
                        {wk.title}
                      </h2>
                      <p className="mt-0.5 font-mono-tech text-xs text-[#7A92B0]">
                        {wk.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#9FB3CC]">
                    {wk.description}
                  </p>

                  {/* Hardware Stack */}
                  <div className="mt-5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6E86A3]">
                      HARDWARE_&_TOOL_STACK:
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {wk.hardwareStack.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-[#1C2A3E] bg-[#070B12] px-2.5 py-1 font-mono-tech text-[11px] text-[#E6F1FF]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Outcomes & Inspector Trigger */}
                <div className="mt-5 border-t border-[#182538] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-tech text-[11px] text-[#8FA8C8]">
                      LEVEL: <strong className="text-[#E6F1FF]">{wk.level}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedId(wk.id)}
                      className={`rounded-md border px-3 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer ${
                        isInspected
                          ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                          : 'border-[#1C2A3E] bg-[#070B12] text-[#B6C8DF] hover:border-[#00E5FF]/40'
                      }`}
                    >
                      {isInspected ? 'INSPECTING DATASHEET' : 'INSPECT OUTCOMES'}
                    </button>
                  </div>
                </div>
              </div>
            </ICChipCard>
          );
        })}
      </div>

      <PCBTraceDivider label="LAB_BENCH_DATASHEET_INSPECTOR" />

      {/* Interactive Datasheet Inspector */}
      <section className="rounded-2xl border border-[#1C2A3E] bg-[#0A111C] p-5 sm:p-7">
        <div className="flex flex-col gap-4 border-b border-[#1C2A3E] pb-5 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#00E5FF]">
              SELECTED_MODULE // {activeWorkshop.id}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#E6F1FF]">
              {activeWorkshop.title}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {WORKSHOPS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setSelectedId(w.id)}
                className={`rounded-md border px-3 py-1.5 font-mono-tech text-xs transition-colors cursor-pointer ${
                  w.id === selectedId
                    ? 'border-[#FFB020] bg-[#FFB020]/15 text-[#FFB020]'
                    : 'border-[#1C2A3E] bg-[#070B12] text-[#7A92B0] hover:text-[#E6F1FF]'
                }`}
              >
                {w.id}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[#8FA8C8]">
              KEY_HANDS_ON_OUTCOMES
            </h4>
            <ul className="mt-3 space-y-3">
              {activeWorkshop.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 rounded-lg border border-[#182538] bg-[#070B12] p-3 text-sm text-[#C7D7EA]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00FF94]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#182538] bg-[#070B12] p-4">
            <div>
              <div className="font-mono-tech text-[11px] text-[#FFB020]">REGISTRATION_STATUS</div>
              <div className="mt-1 font-display text-lg font-bold text-[#E6F1FF]">
                Draft Track Preview
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#8FA8C8]">
                Because these four workshops run in parallel on Day 2, seat allocations and kit
                assignments will open alongside the official schedule release.
              </p>
            </div>
            <Link
              to="/hackathon"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#00E5FF]/15 border border-[#00E5FF]/40 px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#00E5FF] hover:bg-[#00E5FF]/25"
            >
              Next: Hackathon & Expo
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
