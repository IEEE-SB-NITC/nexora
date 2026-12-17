import { Link } from 'react-router-dom';
import { Cpu, MapPin, Radio } from 'lucide-react';
import { FEST_INFO } from '../../data/festData';

export default function Footer() {
  return (
    <footer className="relative border-t border-[#1C2A3E] bg-[#05080F] pb-20 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Identity */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <Cpu className="h-5 w-5 text-[#00E5FF]" />
              <span className="font-display text-xl font-bold tracking-wider text-[#E6F1FF]">
                {FEST_INFO.name}
              </span>
              <span className="rounded border border-[#FFB020]/30 bg-[#FFB020]/10 px-2 py-0.5 font-mono-tech text-[10px] text-[#FFB020]">
                DRAFT REV 0.1
              </span>
            </div>
            <p className="mt-2 font-mono-tech text-xs text-[#00E5FF]">
              {FEST_INFO.subtitle} — {FEST_INFO.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8FA8C8]">
              An initiative by {FEST_INFO.organizer} in alignment with the{' '}
              {FEST_INFO.society}. Bringing students, researchers, and industrial
              electronics leaders onto one engineering testbed.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 font-mono-tech text-xs text-[#6E86A3]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#00E5FF]" />
                {FEST_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Radio className="h-3.5 w-3.5 text-[#00FF94]" />
                {FEST_INFO.coordinates}
              </span>
            </div>
          </div>

          {/* Route Pins */}
          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E6F1FF]">
              PINOUT // PAGES
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#8FA8C8]">
              <li>
                <Link to="/" className="hover:text-[#00E5FF] transition-colors">
                  Overview & Draft Scheme
                </Link>
              </li>
              <li>
                <Link to="/lectures" className="hover:text-[#00E5FF] transition-colors">
                  Lectures & Forums
                </Link>
              </li>
              <li>
                <Link to="/workshops" className="hover:text-[#00E5FF] transition-colors">
                  Hands-on Workshops
                </Link>
              </li>
              <li>
                <Link to="/hackathon" className="hover:text-[#00E5FF] transition-colors">
                  Hackathon & Prototype Expo
                </Link>
              </li>
              <li>
                <Link to="/schedule" className="hover:text-[#00E5FF] transition-colors">
                  Schedule (Coming Soon)
                </Link>
              </li>
            </ul>
          </div>

          {/* Conclave Pillars */}
          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E6F1FF]">
              3-DAY ARCHITECTURE
            </h3>
            <ul className="mt-3 space-y-2 font-mono-tech text-xs text-[#8FA8C8]">
              <li>
                <span className="text-[#00E5FF]">D1:</span> Learn & Discover
              </li>
              <li>
                <span className="text-[#FFB020]">D2:</span> Build & Innovate
              </li>
              <li>
                <span className="text-[#00FF94]">D3:</span> Lead & Grow
              </li>
            </ul>
            <div className="mt-4 rounded-lg border border-[#1C2A3E] bg-[#0B121D] p-3 font-mono-tech text-[11px] text-[#7A92B0]">
              Note: Event scheme & tracks shown are preliminary drafts subject to final IEEE SB NITC schedule release.
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#142033] pt-6 font-mono-tech text-xs text-[#5E7694] sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} NEXORA • IEEE SB NIT Calicut
          </span>
          <span>PCB_THEME // #070B12 • #00E5FF • #FFB020</span>
        </div>
      </div>
    </footer>
  );
}
