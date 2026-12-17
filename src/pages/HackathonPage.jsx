import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, Flame, Trophy, Users, Wrench, Zap } from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import ElectricBorder from '../components/reactbits/ElectricBorder';
import {
  ICChipCard,
  LedIndicator,
  PCBTraceDivider,
} from '../components/electronics/PCBComponents';
import { DAY2_EXTRA_BLOCKS, HACKATHON_TRACKS } from '../data/festData';

export default function HackathonPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#1C2A3E] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <LedIndicator label="DAY 2 // BUILD AND INNOVATE" color="amber" />
          <LedIndicator label="HARDWARE + FIRMWARE SPRINT" color="green" pulse={false} />
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#E6F1FF] sm:text-5xl">
          <DecryptedText text="Industrial Electronics Hackathon & Expo" />
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#9FB3CC] sm:text-base">
          Where circuit design meets industrial reality. Compete in the flagship{' '}
          <span className="text-[#E6F1FF] font-medium">Industrial Electronics Hackathon</span>,
          exhibit builds at the{' '}
          <span className="text-[#E6F1FF] font-medium">Student Innovation and Prototype Expo</span>,
          get <span className="text-[#E6F1FF] font-medium">Expert Mentoring</span>, and connect at
          the <span className="text-[#E6F1FF] font-medium">Gala Dinner & Networking Evening</span>.
        </p>
      </div>

      {/* Flagship ElectricBorder Hackathon Brief */}
      <section className="mt-8">
        <ElectricBorder variant="amber" innerClassName="p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded bg-[#FFB020]/15 px-2.5 py-1 font-mono-tech text-xs font-bold text-[#FFB020]">
                  <Flame className="h-3.5 w-3.5" />
                  FLAGSHIP BUILD CHALLENGE
                </span>
                <span className="font-mono-tech text-xs text-[#00E5FF]">
                  // INDUSTRIAL_ELECTRONICS_HACKATHON
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold text-[#E6F1FF] sm:text-4xl">
                Engineer Real-Time Industrial Solutions Under Pressure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7BBD4] sm:text-base">
                Teams tackle problem statements spanning industrial automation, smart grids and
                power conversion, predictive maintenance, and cyber-physical robotics—judged on
                electrical safety, hardware execution, telemetry clarity, and industrial viability.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-[#1C2A3E] bg-[#070B12] p-3">
                  <div className="font-mono-tech text-[10px] text-[#6E86A3]">TEAM_SIZE</div>
                  <div className="mt-1 font-display text-lg font-bold text-[#E6F1FF]">
                    2 – 4 Members
                  </div>
                </div>
                <div className="rounded-lg border border-[#1C2A3E] bg-[#070B12] p-3">
                  <div className="font-mono-tech text-[10px] text-[#6E86A3]">BUILD_MODE</div>
                  <div className="mt-1 font-display text-lg font-bold text-[#00E5FF]">
                    HW + Embedded
                  </div>
                </div>
                <div className="rounded-lg border border-[#1C2A3E] bg-[#070B12] p-3">
                  <div className="font-mono-tech text-[10px] text-[#6E86A3]">MENTORING</div>
                  <div className="mt-1 font-display text-lg font-bold text-[#00FF94]">
                    Industry Jury
                  </div>
                </div>
                <div className="rounded-lg border border-[#1C2A3E] bg-[#070B12] p-3">
                  <div className="font-mono-tech text-[10px] text-[#6E86A3]">RECOGNITION</div>
                  <div className="mt-1 font-display text-lg font-bold text-[#FFB020]">
                    Day 3 Awards
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#1C2A3E] bg-[#070B12]/90 p-5 lg:col-span-4">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#00E5FF]">
                <Trophy className="h-4 w-4 text-[#FFB020]" />
                <span>EVALUATION_WEIGHTS (DRAFT)</span>
              </div>
              <div className="mt-4 space-y-3 font-mono-tech text-xs">
                {[
                  { label: 'Hardware & Circuit Rigor', pct: 35, color: 'bg-[#00E5FF]' },
                  { label: 'Industrial Problem Fit', pct: 30, color: 'bg-[#FFB020]' },
                  { label: 'Firmware / Telemetry Integration', pct: 20, color: 'bg-[#00FF94]' },
                  { label: 'Prototype Demo & Pitch', pct: 15, color: 'bg-[#60A5FA]' },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-[#B6C8DF]">
                      <span>{row.label}</span>
                      <span>{row.pct}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#142033]">
                      <div className={`h-full ${row.color}`} style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/schedule"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#FFB020]/50 bg-[#FFB020]/15 px-4 py-2.5 font-mono-tech text-xs font-bold text-[#FFB020] hover:bg-[#FFB020]/25"
              >
                Check Schedule Release
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </ElectricBorder>
      </section>

      <PCBTraceDivider label="HACKATHON_PROBLEM_TRACKS" />

      {/* 4 Hackathon Tracks */}
      <section>
        <div className="mb-6">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#00E5FF]">
            // DOMAIN_CHANNELS
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#E6F1FF] sm:text-3xl">
            Draft Problem Domains
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {HACKATHON_TRACKS.map((trk, idx) => (
            <ICChipCard
              key={trk.id}
              code={`${trk.id} // CH-0${idx + 1}`}
              accent={idx % 2 === 0 ? 'cyan' : 'amber'}
              showPins={false}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Zap className="h-5 w-5 text-[#00E5FF]" />
                  <h3 className="font-display text-lg font-bold text-[#E6F1FF]">{trk.name}</h3>
                </div>
                <span className="font-mono-tech text-xs text-[#00FF94]">
                  {trk.signalMetric}% FIT
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#8FA8C8]">{trk.focus}</p>
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#142033]">
                <div
                  className="h-full bg-gradient-to-r from-[#00E5FF] to-[#FFB020]"
                  style={{ width: `${trk.signalMetric}%` }}
                />
              </div>
            </ICChipCard>
          ))}
        </div>
      </section>

      <PCBTraceDivider label="EXPO_MENTORING_AND_GALA" />

      {/* Prototype Expo, Mentoring, and Gala Dinner */}
      <section>
        <div className="mb-6">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FFB020]">
            // DAY_2_ECOSYSTEM_BLOCKS
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#E6F1FF] sm:text-3xl">
            Expo, Mentoring & Gala Networking
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {DAY2_EXTRA_BLOCKS.map((blk) => {
            const Icon =
              blk.id === 'EXP-01' ? Cpu : blk.id === 'MNT-01' ? Compass : Users;
            return (
              <ICChipCard key={blk.id} code={blk.badge} accent={blk.accent}>
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C2A3E] bg-[#070B12] text-[#00E5FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#E6F1FF]">{blk.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9FB3CC]">
                      {blk.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#182538] pt-4 font-mono-tech text-xs text-[#B6C8DF]">
                    {blk.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <Wrench className="h-3.5 w-3.5 text-[#FFB020]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </ICChipCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}
