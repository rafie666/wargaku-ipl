import React, { useState, useRef, useEffect } from 'react';
import { ROLES_DATA } from '../data/rolesData';
import { ArrowRight, Sparkles, ChevronDown, Check } from 'lucide-react';

export default function RoleTabs({ onOpenRolesDetail }) {
  const [selectedRole, setSelectedRole] = useState(ROLES_DATA[0].id);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentRole = ROLES_DATA.find((r) => r.id === selectedRole) || ROLES_DATA[0];
  const CurrentIcon = currentRole.icon;

  return (
    <section id="peran" className="py-10 sm:py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Header - Simple & Concise */}
        <div className="text-center space-y-1.5 sm:space-y-3 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-800 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            Ekosistem Terintegrasi
          </div>
          <h2 className="text-lg sm:text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            5 Peran Lingkungan Terhubung
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Pilih peran melalui menu dropdown di bawah untuk melihat ringkasan tugas:
          </p>
        </div>

        {/* Role Selection Dropdown on Landing Page */}
        <div className="relative max-w-md mx-auto mb-6" ref={dropdownRef}>
          <label className="block text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 text-left">
            Pilih Peran:
          </label>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full bg-white hover:bg-slate-50 border-2 border-brand-300 hover:border-brand-500 rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center justify-between shadow-soft transition-all text-left group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-700 shrink-0">
                <CurrentIcon className="w-4 h-4 sm:w-5 sm:h-5" />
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

          {/* Dropdown Options */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl sm:rounded-2xl border border-slate-200 shadow-2xl p-1.5 z-30 animate-in fade-in zoom-in-95 duration-150">
              {ROLES_DATA.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => {
                      setSelectedRole(role.id);
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-left transition-colors ${
                      isSelected ? 'bg-brand-50 text-brand-900 font-bold' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                        isSelected ? 'bg-brand-700 text-white border-brand-700' : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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

        {/* Selected Role Mini Preview Card */}
        <div className="bg-slate-50 rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-xs max-w-md mx-auto text-left">
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-200/60">
            <div className="flex items-center gap-2">
              <CurrentIcon className="w-4 h-4 text-brand-700" />
              <span className="text-xs sm:text-sm font-bold text-slate-900">{currentRole.title}</span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold text-brand-800 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
              Peran Terpilih
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
            {currentRole.summary}
          </p>

          <button
            onClick={() => onOpenRolesDetail(selectedRole)}
            className="w-full bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
          >
            <span>Buka Halaman Detail {currentRole.shortTitle}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
