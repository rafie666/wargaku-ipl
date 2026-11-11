import React, { useState, useEffect } from 'react';
import { Download, Smartphone, Menu, X, ChevronRight, Globe, ExternalLink, Users } from 'lucide-react';
import glosindoLogo from '../assets/logo-glosindo.png';

export default function Navbar({ onOpenQr, onOpenRolesDetail, onNavigateHome }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3'
          : 'bg-brand-950/90 backdrop-blur-md border-b border-brand-800/40 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <a 
            href="#" 
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            className="flex items-center gap-2 sm:gap-3 group"
          >
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-white p-1 shadow-sm border border-slate-200/80 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
              <img 
                src={glosindoLogo} 
                alt="Logo Glosindo" 
                className="h-full w-full object-contain" 
              />
            </div>
            <div className="flex flex-col">
              <span className={`text-sm sm:text-xl font-extrabold tracking-tight leading-none ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                GLOSINDO <span className="text-cyanAccent-500">IPL</span>
              </span>
              <span className={`text-[9px] sm:text-[10px] tracking-wide font-medium mt-0.5 truncate max-w-[130px] sm:max-w-none ${scrolled ? 'text-slate-500' : 'text-brand-200/90'}`}>
                Global Media Pratama Solusindo
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-7 lg:gap-8">
            <a
              href="#fitur"
              onClick={() => { if (onNavigateHome) onNavigateHome(); }}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-slate-600 hover:text-brand-600' : 'text-slate-200 hover:text-white'
              }`}
            >
              Fitur Warga
            </a>
            <button
              onClick={() => {
                if (onOpenRolesDetail) onOpenRolesDetail();
              }}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-slate-600 hover:text-brand-600' : 'text-slate-200 hover:text-white'
              }`}
            >
              Detail Peran
            </button>
            <a
              href="#panduan"
              onClick={() => { if (onNavigateHome) onNavigateHome(); }}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-slate-600 hover:text-brand-600' : 'text-slate-200 hover:text-white'
              }`}
            >
              Cara Pasang APK
            </a>
            <a
              href="#faq"
              onClick={() => { if (onNavigateHome) onNavigateHome(); }}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-slate-600 hover:text-brand-600' : 'text-slate-200 hover:text-white'
              }`}
            >
              Tanya Jawab
            </a>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="/app/"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs font-bold px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm active:scale-95 ${
                scrolled
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
                  : 'bg-brand-900/80 hover:bg-brand-800 text-white border border-brand-700/60'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-cyanAccent-400" />
              <span>Demo Web</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <button
              onClick={onOpenQr}
              className={`text-xs font-semibold px-3 py-2 rounded-xl border transition-all flex items-center gap-1.5 ${
                scrolled
                  ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                  : 'border-brand-700 text-brand-100 hover:bg-brand-900/60'
              }`}
              title="Tampilkan QR code untuk scan di HP"
            >
              <Smartphone className="w-3.5 h-3.5 text-cyanAccent-400" />
              Scan QR
            </button>

            <a
              href="/wargaku-ipl.apk"
              download="wargaku-ipl.apk"
              className="bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-2 active:scale-95"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              Download APK
            </a>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="md:hidden flex items-center gap-1.5">
            <a
              href="/wargaku-ipl.apk"
              download="wargaku-ipl.apk"
              className="bg-brand-600 active:bg-brand-700 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-sm active:scale-95"
            >
              <Download className="w-3 h-3" />
              <span>APK (47M)</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 rounded-lg transition-colors ${
                scrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-brand-900'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-3.5 pt-2.5 pb-4 shadow-xl animate-in slide-in-from-top-2">
          {/* Dedicated Roles Highlight Button */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              if (onOpenRolesDetail) onOpenRolesDetail();
            }}
            className="w-full mb-2 text-brand-900 font-bold py-2.5 px-3 rounded-xl bg-brand-50 hover:bg-brand-100 flex items-center justify-between text-xs border border-brand-200 shadow-xs"
          >
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-700" />
              <span>Buka Detail 5 Peran Lingkungan</span>
            </span>
            <ChevronRight className="w-4 h-4 text-brand-700" />
          </button>

          {/* 2-Column Grid Navigation Links on Mobile */}
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            <a
              href="#fitur"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigateHome) onNavigateHome();
              }}
              className="text-slate-700 font-semibold py-2 px-2.5 rounded-lg bg-slate-50 hover:bg-brand-50 hover:text-brand-700 flex items-center justify-between text-[11px]"
            >
              <span>Fitur Warga</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <a
              href="#peran"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigateHome) onNavigateHome();
              }}
              className="text-slate-700 font-semibold py-2 px-2.5 rounded-lg bg-slate-50 hover:bg-brand-50 hover:text-brand-700 flex items-center justify-between text-[11px]"
            >
              <span>Ekosistem</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <a
              href="#panduan"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigateHome) onNavigateHome();
              }}
              className="text-slate-700 font-semibold py-2 px-2.5 rounded-lg bg-slate-50 hover:bg-brand-50 hover:text-brand-700 flex items-center justify-between text-[11px]"
            >
              <span>Pasang APK</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <a
              href="#faq"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigateHome) onNavigateHome();
              }}
              className="text-slate-700 font-semibold py-2 px-2.5 rounded-lg bg-slate-50 hover:bg-brand-50 hover:text-brand-700 flex items-center justify-between text-[11px]"
            >
              <span>Tanya Jawab</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>

          <div className="pt-2.5 mt-2.5 border-t border-slate-100 grid grid-cols-2 gap-2">
            <a
              href="/app/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded-lg text-center flex items-center justify-center gap-1.5 text-xs shadow-sm"
            >
              <Globe className="w-3.5 h-3.5 text-cyanAccent-400" />
              <span>Demo Web</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href="/wargaku-ipl.apk"
              download="wargaku-ipl.apk"
              className="bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-bold py-2 rounded-lg text-center flex items-center justify-center gap-1.5 shadow-sm text-xs"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              <span>Unduh APK</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
