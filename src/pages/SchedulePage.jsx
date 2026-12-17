import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BellRing,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Radio,
  ArrowRight,
} from 'lucide-react';
import DecryptedText from '../components/reactbits/DecryptedText';
import ElectricBorder from '../components/reactbits/ElectricBorder';
import {
  LedIndicator,
  PCBImageFrame,
  PCBTraceDivider,
} from '../components/electronics/PCBComponents';
import { DRAFT_DAYS } from '../data/festData';

export default function SchedulePage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showDraftOutline, setShowDraftOutline] = useState(true);

  const handleNotifySubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-2">
          <LedIndicator label="TIMELINE // STANDBY_MODE" color="amber" />
          <LedIndicator label="SCHEDULE_TBD" color="cyan" pulse={false} />
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#E6F1FF] sm:text-5xl">
          <DecryptedText text="Conclave Schedule" />
        </h1>
      </div>

      {/* Main Standby Terminal Notice */}
      <div className="mt-8">
        <ElectricBorder variant="cyan" innerClassName="p-5 sm:p-8">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <PCBImageFrame
                src="/images/oscilloscope-power.jpg"
                alt="Oscilloscope laboratory screen awaiting timing signal sync"
                camLabel="CLOCK_SYNC // STANDBY"
                aspectClass="aspect-[4/3]"
              />
            </div>

            <div className="flex flex-col items-start text-left lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#FFB020]/40 bg-[#070B12] px-3 py-1.5 font-mono-tech text-xs text-[#FFB020]">
                <CalendarClock className="h-4 w-4" />
                <span>SIGNAL_STATUS // AWAITING_FINAL_SYNC</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold text-[#E6F1FF] sm:text-3xl">
                The Official Schedule Will Be Released Nearing the Fest Start
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[#9FB3CC]">
                Speaker slots, lab bench timings, industrial visit departures, and venue halls for{' '}
                <span className="font-semibold text-[#E6F1FF]">NEXORA — IEEE SB NIT Calicut</span>{' '}
                are being finalized and will be published here closer to the fest start.
              </p>

              {/* Stay Notified Input */}
              <div className="mt-6 w-full rounded-xl border border-[#1C2A3E] bg-[#070B12]/90 p-4">
                {subscribed ? (
                  <div className="flex items-center gap-2.5 py-1 font-mono-tech text-xs text-[#00FF94]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      Alert logged locally. Check IEEE SB NIT Calicut updates near fest launch!
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleNotifySubmit} className="space-y-2.5">
                    <div className="flex items-center gap-2 font-mono-tech text-xs text-[#B6C8DF]">
                      <BellRing className="h-4 w-4 text-[#FFB020]" />
                      <span>Ping me when the official schedule goes live</span>
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@nitc.ac.in or ieee.org"
                        className="w-full rounded-lg border border-[#1C2A3E] bg-[#0B121D] px-3.5 py-2.5 font-mono-tech text-xs text-[#E6F1FF] placeholder-[#5E7694] focus:border-[#00E5FF] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="shrink-0 rounded-lg bg-[#00E5FF] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-[#05080F] transition-colors hover:bg-[#33ECFF] cursor-pointer"
                      >
                        Notify Me
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ElectricBorder>
      </div>

      <PCBTraceDivider label="PRELIMINARY_DAY_OUTLINE" />

      {/* Collapsible Draft Scheme Quick Reference */}
      <section className="rounded-2xl border border-[#1C2A3E] bg-[#0A111C] p-5 sm:p-6">
        <button
          type="button"
          onClick={() => setShowDraftOutline((v) => !v)}
          className="flex w-full items-center justify-between text-left cursor-pointer"
        >
          <div>
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[#00E5FF]">
              <Radio className="h-3.5 w-3.5" />
              <span>DRAFT_REFERENCE // DAY_1_TO_DAY_3</span>
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-[#E6F1FF]">
              Tentative 3-Day Event Sequence (Subject to Change)
            </h3>
          </div>
          <span className="ml-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1C2A3E] bg-[#070B12] text-[#8FA8C8]">
            {showDraftOutline ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </span>
        </button>

        {showDraftOutline && (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {DRAFT_DAYS.map((dayObj) => (
              <div
                key={dayObj.id}
                className="overflow-hidden rounded-xl border border-[#182538] bg-[#070B12]"
              >
                <PCBImageFrame
                  src={dayObj.image}
                  alt={dayObj.imageAlt}
                  camLabel={dayObj.day}
                  aspectClass="aspect-[16/9]"
                  className="rounded-none border-0 border-b border-[#182538]"
                />
                <div className="p-4">
                  <div className="font-mono-tech text-xs font-bold text-[#00E5FF]">
                    {dayObj.title}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] text-[#FFB020]">
                    {dayObj.theme}
                  </div>
                  <ul className="mt-3 space-y-2 border-t border-[#142033] pt-3 text-xs text-[#9FB3CC]">
                    {dayObj.items.map((it) => (
                      <li key={it.code} className="flex items-start gap-2">
                        <span className="mt-0.5 font-mono-tech text-[10px] text-[#6E86A3]">
                          {it.code}
                        </span>
                        <span>{it.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#182538] pt-4">
          <span className="font-mono-tech text-xs text-[#7A92B0]">
            Explore individual tracks while timings are finalized:
          </span>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/lectures"
              className="inline-flex items-center gap-1 rounded-md border border-[#1C2A3E] bg-[#070B12] px-3 py-1.5 font-mono-tech text-xs text-[#00E5FF] hover:border-[#00E5FF]/50"
            >
              Lectures <ArrowRight className="h-3 w-3" />
            </Link>
            <Link
              to="/workshops"
              className="inline-flex items-center gap-1 rounded-md border border-[#1C2A3E] bg-[#070B12] px-3 py-1.5 font-mono-tech text-xs text-[#FFB020] hover:border-[#FFB020]/50"
            >
              Workshops <ArrowRight className="h-3 w-3" />
            </Link>
            <Link
              to="/hackathon"
              className="inline-flex items-center gap-1 rounded-md border border-[#1C2A3E] bg-[#070B12] px-3 py-1.5 font-mono-tech text-xs text-[#00FF94] hover:border-[#00FF94]/50"
            >
              Hackathon <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
