import React, { useState, useEffect, useRef } from 'react';
import { ROLES_DATA } from '../data/rolesData';
import { ArrowLeft, Check, Download, ShieldCheck, Sparkles, ChevronDown } from 'lucide-react';
import glosindoLogo from '../assets/logo-glosindo.png';

export default function RolesDetailPage({ initialRoleId, onBack }) {
  const [activeRole, setActiveRole] = useState(initialRoleId || 'warga');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (initialRoleId) {
      setActiveRole(initialRoleId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [initialRoleId]);

  // Click outside listener for dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentRole = ROLES_DATA.find((r) => r.id === activeRole) || ROLES_DATA[0];
  const CurrentIcon = currentRole.icon;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* Top Bar Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-3 sm:px-8 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-brand-700 bg-slate-100 hover:bg-slate-200/80 px-3 py-1.5 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-brand-600" />
            <span>Kembali ke Beranda</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-white p-0.5 border border-slate-200 flex items-center justify-center">
              <img src={glosindoLogo} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-xs sm:text-sm font-extrabold text-slate-900 hidden sm:inline">
              GLOSINDO <span className="text-cyanAccent-500">IPL</span>
            </span>
          </div>

          <a
            href="/wargaku-ipl.apk"
            download="wargaku-ipl.apk"
            className="bg-brand-600 hover:bg-brand-700 text-white text-[11px] sm:text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download APK</span>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-1.5 sm:space-y-3 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>Rincian Hak Akses & Peran Ekosistem</span>
          </div>
          <h1 className="text-xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            Detail Peran Terintegrasi
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Gunakan menu dropdown di bawah untuk beralih antar-peran:
          </p>
        </div>

        {/* Role Selector Dropdown */}
        <div className="relative max-w-md mx-auto mb-6 sm:mb-8" ref={dropdownRef}>
          <label className="block text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 text-left">
            Pilih Peran yang Ingin Dilihat:
          </label>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full bg-white hover:bg-slate-50 border-2 border-brand-300 hover:border-brand-500 rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center justify-between shadow-soft transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-700 shrink-0">
                <CurrentIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-base font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
                  {currentRole.title}
                </div>
                <div className="text-[10px] sm:text-xs text-slate-500 font-medium truncate max-w-[210px] sm:max-w-xs">
                  {currentRole.tagline}
                </div>
              </div>
            </div>
            <ChevronDown className={`w-5 h-5 text-slate-400 group-hover:text-brand-600 transition-transform duration-200 shrink-0 ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Options Menu */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl sm:rounded-2xl border border-slate-200 shadow-2xl p-1.5 z-30 animate-in fade-in zoom-in-95 duration-150">
              {ROLES_DATA.map((role) => {
                const Icon = role.icon;
                const isSelected = activeRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => {
                      setActiveRole(role.id);
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-left transition-colors ${
                      isSelected ? 'bg-brand-50 text-brand-900 font-bold' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                        isSelected ? 'bg-brand-700 text-white border-brand-700' : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold leading-tight">{role.title}</div>
                        <div className="text-[10px] text-slate-500 font-normal truncate max-w-[200px] sm:max-w-xs">{role.tagline}</div>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-brand-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Active Role Detail Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-slate-200 shadow-soft">
          
          {/* Header of Role */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 sm:pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-700 shrink-0 shadow-xs">
                <CurrentIcon className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <h2 className="text-lg sm:text-2xl font-black text-slate-900">
                  {currentRole.title}
                </h2>
                <p className="text-xs sm:text-sm text-brand-700 font-semibold mt-0.5">
                  {currentRole.tagline}
                </p>
              </div>
            </div>
            <span className="text-[10px] sm:text-xs bg-brand-50 text-brand-800 px-2.5 py-1 rounded-full font-bold border border-brand-200">
              Hak Akses Terverifikasi
            </span>
          </div>

          {/* Role Summary */}
          <p className="mt-4 sm:mt-6 text-xs sm:text-base text-slate-700 leading-relaxed">
            {currentRole.summary}
          </p>

          {/* Key Points - 2-Col Grid on Mobile, 1-Col on Desktop */}
          <div className="mt-4 sm:mt-6">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-2 sm:mb-3">
              Fitur & Kewenangan Khusus:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {currentRole.points.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                    {pt}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Highlight */}
          <div className="mt-5 sm:mt-8 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-brand-950 text-white flex items-center gap-2.5 border border-brand-800">
            <div className="w-2 h-2 rounded-full bg-cyanAccent-400 shrink-0" />
            <p className="text-[11px] sm:text-sm text-slate-200 font-medium leading-relaxed">
              {currentRole.highlight}
            </p>
          </div>

        </div>

        {/* Back Button Action Bottom */}
        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow transition-all active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Halaman Utama</span>
          </button>
        </div>

      </main>

      {/* Mini Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-6 border-t border-slate-800 text-center">
        <p>© 2026 PT GLOSINDO • Lead Developer: Adly • Aplikasi Wargaku IPL</p>
      </footer>
    </div>
  );
}
