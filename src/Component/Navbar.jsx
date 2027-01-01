import { useState, useEffect, useRef } from 'react';
import testLogo from '../assets/TestLogo.svg';
import home from '../assets/home.svg';
import group from '../assets/group.svg';
import calendarToday from '../assets/calendar_today.svg';
import chats from '../assets/chat_bubble.svg';
import creditCard from '../assets/credit_card.svg';
import seniorDoctor from '../assets/seniorDoctor.png';
import settings from '../assets/settings.svg';
import more from '../assets/more.svg';

const navItems = [
  { label: 'Overview', icon: home },
  { label: 'Patients', icon: group },
  { label: 'Schedule', icon: calendarToday },
  { label: 'Message', icon: chats },
  { label: 'Transactions', icon: creditCard },
];

function Navbar({
  activeTab = 'Patients',
  onTabChange,
  tempUnit = 'F',
  onTempUnitChange,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'settings' | 'more' | null
  const menuContainerRef = useRef(null);

  useEffect(() => {
    if (!mobileMenuOpen && !openMenu) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setOpenMenu(null);
      }
    };

    const handleClickOutside = (event) => {
      if (openMenu && menuContainerRef.current && !menuContainerRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen, openMenu]);

  const handleSelectTab = (label) => {
    onTabChange?.(label);
    setMobileMenuOpen(false);
    setOpenMenu(null);
  };

  return (
    <header className="relative max-w-[1600px] mx-auto w-full">
      <div className="flex items-center justify-between bg-white px-5 md:px-8 py-4 rounded-full shadow-sm w-full">
        <button
          type="button"
          onClick={() => handleSelectTab('Overview')}
          className="flex items-center cursor-pointer"
          aria-label="Go to Overview"
        >
          <img src={testLogo} alt="Tech.Care Logo" className="h-10 md:h-12 w-auto object-contain" />
        </button>

        <nav className="hidden md:flex items-center gap-3 lg:gap-5" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeTab === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelectTab(item.label)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#01F0D0] text-[#07263E] rounded-full transition-all cursor-pointer'
                    : 'flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#07263E] opacity-70 hover:opacity-100 transition-opacity cursor-pointer'
                }
              >
                <img src={item.icon} alt="" className="w-4 h-4" /> {item.label}
              </button>
            );
          })}
        </nav>

        <div ref={menuContainerRef} className="relative flex items-center gap-2 sm:gap-3 md:border-l md:border-[#F6F7F8] md:pl-6">
          <img src={seniorDoctor} alt="Dr. Jose Simmons" className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover" />
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-sm font-bold text-[#07263E]">Dr. Jose Simmons</span>
            <span className="text-xs text-[#707070]">General Practitioner</span>
          </div>

          <div className="hidden sm:flex items-center gap-1 ml-2 border-l border-[#F6F7F8] pl-3">
            <button
              type="button"
              onClick={() => setOpenMenu((prev) => (prev === 'settings' ? null : 'settings'))}
              aria-label="Settings"
              aria-expanded={openMenu === 'settings'}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                openMenu === 'settings' ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'
              }`}
            >
              <img src={settings} alt="" className="w-5 h-5 opacity-80 hover:opacity-100" />
            </button>
            <button
              type="button"
              onClick={() => setOpenMenu((prev) => (prev === 'more' ? null : 'more'))}
              aria-label="More options"
              aria-expanded={openMenu === 'more'}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                openMenu === 'more' ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'
              }`}
            >
              <img src={more} alt="" className="w-5 h-5 opacity-80 hover:opacity-100" />
            </button>
          </div>

          {openMenu === 'settings' && (
            <div
              role="dialog"
              aria-label="Display settings"
              className="hidden sm:flex flex-col gap-3 absolute right-0 top-14 w-64 bg-white rounded-2xl shadow-lg border border-[#F6F7F8] p-4 z-50 text-left"
            >
              <div className="border-b border-[#F6F7F8] pb-2">
                <p className="text-sm font-extrabold text-[#07263E]">Settings</p>
                <p className="text-xs text-[#707070]">Display preferences</p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#07263E]">Temperature unit</span>
                <div className="flex items-center bg-[#F6F7F8] rounded-full p-0.5">
                  {['F', 'C'].map((unit) => (
                    <button
                      key={unit}
                      type="button"
                      onClick={() => onTempUnitChange?.(unit)}
                      aria-pressed={tempUnit === unit}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        tempUnit === unit ? 'bg-[#07263E] text-white' : 'text-[#07263E]'
                      }`}
                    >
                      °{unit}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-[11px] text-[#707070] pt-1 border-t border-[#F6F7F8]">
                Clinic: Tech.Care Health (Demo)
              </p>
            </div>
          )}

          {openMenu === 'more' && (
            <div
              role="menu"
              aria-label="Quick actions"
              className="hidden sm:flex flex-col gap-1 absolute right-0 top-14 w-52 bg-white rounded-2xl shadow-lg border border-[#F6F7F8] p-2 z-50 text-left"
            >
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelectTab(item.label)}
                  className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-[#07263E] hover:bg-[#F6F7F8] transition-colors cursor-pointer"
                >
                  Go to {item.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            className="md:hidden p-2 rounded-full hover:bg-[#F6F7F8] text-[#07263E] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden absolute left-0 right-0 mt-3 bg-white rounded-2xl shadow-lg p-4 z-40 flex flex-col gap-1 border border-[#F6F7F8]"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelectTab(item.label)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'flex items-center gap-3 px-4 py-3 text-sm font-semibold bg-[#01F0D0] text-[#07263E] rounded-xl transition-all cursor-pointer text-left'
                    : 'flex items-center gap-3 px-4 py-3 text-sm font-semibold text-[#07263E] hover:bg-[#F6F7F8] rounded-xl transition-colors cursor-pointer text-left'
                }
              >
                <img src={item.icon} alt="" className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}

          <div className="sm:hidden mt-2 pt-3 border-t border-[#F6F7F8] flex items-center justify-between px-2">
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-[#07263E]">Dr. Jose Simmons</span>
              <span className="text-xs text-[#707070]">Temp unit: °{tempUnit}</span>
            </div>
            <button
              type="button"
              onClick={() => onTempUnitChange?.(tempUnit === 'F' ? 'C' : 'F')}
              className="px-3 py-1.5 rounded-full bg-[#F6F7F8] text-xs font-bold text-[#07263E] cursor-pointer"
            >
              Switch to °{tempUnit === 'F' ? 'C' : 'F'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
