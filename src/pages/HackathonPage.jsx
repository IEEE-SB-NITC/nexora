import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, Flame, Trophy, Users, Wrench, Zap } from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import ElectricBorder from '../components/reactbits/ElectricBorder';
import {
  ICChipCard,
  LedIndicator,
  PCBImageFrame,
  PCBTraceDivider,
} from '../components/electronics/PCBComponents';
import { DAY2_EXTRA_BLOCKS, HACKATHON_TRACKS } from '../data/festData';

export default function HackathonPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#1C2A3E] pb-7">
        <div className="flex flex-wrap items-center gap-2">
          <LedIndicator label="DAY 2 // BUILD AND INNOVATE" color="amber" />
          <LedIndicator label="HARDWARE + FIRMWARE SPRINT" color="green" pulse={false} />
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#E6F1FF] sm:text-5xl">
          <DecryptedText text="Industrial Electronics Hackathon & Expo" />
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#9FB3CC] sm:text-base">
          Compete in the Industrial Electronics Hackathon, exhibit builds at the Prototype Expo,
          connect with mentors, and network at the Gala Dinner.
        </p>
      </div>

      {/* Flagship ElectricBorder Hackathon Brief with Visual */}
      <section className="mt-8">
        <ElectricBorder variant="amber" innerClassName="p-5 sm:p-7">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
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
              <p className="mt-2.5 text-sm leading-relaxed text-[#A7BBD4] sm:text-base">
                Solve industrial automation, power conversion, predictive health, and robotics
                challenges evaluated on circuit rigor, firmware stability, and field impact.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-[#1C2A3E] bg-[#070B12] p-3">
                  <div className="font-mono-tech text-[10px] text-[#6E86A3]">TEAM_SIZE</div>
                  <div className="mt-1 font-display text-base font-bold text-[#E6F1FF] sm:text-lg">
                    2 – 4
                  </div>
                </div>
                <div className="rounded-lg border border-[#1C2A3E] bg-[#070B12] p-3">
                  <div className="font-mono-tech text-[10px] text-[#6E86A3]">BUILD_MODE</div>
                  <div className="mt-1 font-display text-base font-bold text-[#00E5FF] sm:text-lg">
                    HW + FW
                  </div>
                </div>
                <div className="rounded-lg border border-[#1C2A3E] bg-[#070B12] p-3">
                  <div className="font-mono-tech text-[10px] text-[#6E86A3]">MENTORING</div>
                  <div className="mt-1 font-display text-base font-bold text-[#00FF94] sm:text-lg">
                    Industry Jury
                  </div>
                </div>
                <div className="rounded-lg border border-[#1C2A3E] bg-[#070B12] p-3">
                  <div className="font-mono-tech text-[10px] text-[#6E86A3]">AWARDS</div>
                  <div className="mt-1 font-display text-base font-bold text-[#FFB020] sm:text-lg">
                    Day 3
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <PCBImageFrame
                src="/images/hackathon-team.jpg"
                alt="Students collaborating at a technical hackathon"
                camLabel="CAM_HACK // ARENA_LIVE"
                aspectClass="aspect-[16/10]"
              />

              <div className="rounded-xl border border-[#1C2A3E] bg-[#070B12]/90 p-4">
                <div className="flex items-center justify-between font-mono-tech text-xs text-[#00E5FF]">
                  <span className="inline-flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-[#FFB020]" />
                    JUDGING WEIGHTS (DRAFT)
                  </span>
                  <Link to="/schedule" className="text-[#FFB020] hover:underline">
                    Schedule →
                  </Link>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5 font-mono-tech text-[11px] text-[#B6C8DF]">
                  <div>HW & Circuit: 35%</div>
                  <div>Industrial Fit: 30%</div>
                  <div>Firmware/IIoT: 20%</div>
                  <div>Demo & Pitch: 15%</div>
                </div>
              </div>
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

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HACKATHON_TRACKS.map((trk, idx) => (
            <ICChipCard
              key={trk.id}
              code={`${trk.id} // CH-0${idx + 1}`}
              accent={idx % 2 === 0 ? 'cyan' : 'amber'}
              image={trk.image}
              imageAlt={trk.imageAlt}
              camLabel={`${trk.signalMetric}% MATCH`}
              showPins={false}
            >
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 shrink-0 text-[#00E5FF]" />
                <h3 className="font-display text-base font-bold text-[#E6F1FF]">{trk.name}</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#8FA8C8]">{trk.focus}</p>
              <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-[#142033]">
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
              <ICChipCard
                key={blk.id}
                code={blk.badge}
                accent={blk.accent}
                image={blk.image}
                imageAlt={blk.imageAlt}
                camLabel={blk.id}
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#1C2A3E] bg-[#070B12] text-[#00E5FF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#E6F1FF]">{blk.title}</h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9FB3CC]">
                      {blk.description}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-[#182538] pt-3.5 font-mono-tech text-xs text-[#B6C8DF]">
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

        <div className="mt-8 flex justify-end">
          <Link
            to="/schedule"
            className="inline-flex items-center gap-2 rounded-lg border border-[#FFB020]/50 bg-[#FFB020]/10 px-5 py-2.5 font-mono-tech text-xs font-bold text-[#FFB020] hover:bg-[#FFB020]/20"
          >
            Check Schedule Status
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
