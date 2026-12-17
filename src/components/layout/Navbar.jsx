import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Cpu, CalendarClock, Wrench, Mic2, Zap, Home } from 'lucide-react';
import { LedIndicator } from '../electronics/PCBComponents';

const NAV_ITEMS = [
  { to: '/', label: 'Home', cmd: '> init', icon: Home },
  { to: '/lectures', label: 'Lectures', cmd: '> lectures', icon: Mic2 },
  { to: '/workshops', label: 'Workshops', cmd: '> workshops', icon: Wrench },
  { to: '/hackathon', label: 'Hackathon', cmd: '> hackathon', icon: Zap },
  { to: '/schedule', label: 'Schedule', cmd: '> schedule', icon: CalendarClock },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#1C2A3E] bg-[#070B12]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand IC Node */}
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#00E5FF]/40 bg-[#0B121D] shadow-[0_0_15px_rgba(0,229,255,0.18)] transition-transform group-hover:scale-105">
              <Cpu className="h-5 w-5 text-[#00E5FF]" />
              <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#FFB020] shadow-[0_0_6px_#FFB020]" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold tracking-wider text-[#E6F1FF]">
                  NEXORA
                </span>
                <span className="hidden rounded border border-[#00629B]/60 bg-[#00629B]/20 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#00E5FF] sm:inline-block">
                  IEEE IES
                </span>
              </div>
              <p className="font-mono-tech text-[10px] tracking-wider text-[#7A92B0]">
                IEEE SB NIT CALICUT
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ to, label, cmd }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3.5 py-2 font-mono-tech text-xs tracking-wide transition-all ${
                    isActive
                      ? 'border border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.12)]'
                      : 'border border-transparent text-[#9FB3CC] hover:border-[#1C2A3E] hover:bg-[#0B121D] hover:text-[#E6F1FF]'
                  }`
                }
              >
                <span className="hidden lg:inline text-[#4D6480] mr-1">{cmd.split(' ')[0]}</span>
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Right status + mobile toggle */}
          <div className="flex items-center gap-3">
            <LedIndicator
              label="SYS // DRAFT"
              color="green"
              className="hidden sm:inline-flex"
            />
            <button
              type="button"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C2A3E] bg-[#0B121D] text-[#E6F1FF] transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF] md:hidden cursor-pointer"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Breadboard Drawer */}
        {open && (
          <div className="border-t border-[#1C2A3E] bg-[#070B12]/98 px-4 py-4 md:hidden">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#6E86A3]">
                BUS_SELECT // ROUTES
              </span>
              <LedIndicator label="NITC_IES" color="amber" />
            </div>
            <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-2">
              {NAV_ITEMS.map(({ to, label, cmd, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-lg border px-3.5 py-3 font-mono-tech text-sm transition-colors ${
                      isActive
                        ? 'border-[#00E5FF]/50 bg-[#00E5FF]/10 text-[#00E5FF]'
                        : 'border-[#1C2A3E] bg-[#0B121D] text-[#B6C8DF] hover:border-[#00E5FF]/30'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                  <span className="text-xs text-[#5E7694]">{cmd}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Bottom Quick-Pin Dock for thumb-friendly mobile-first navigation */}
      <nav
        aria-label="Mobile quick dock"
        className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-5 border-t border-[#1C2A3E] bg-[#070B12]/95 backdrop-blur-lg md:hidden"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-2 text-[10px] font-mono-tech transition-colors ${
                isActive ? 'text-[#00E5FF]' : 'text-[#7A92B0] hover:text-[#E6F1FF]'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
