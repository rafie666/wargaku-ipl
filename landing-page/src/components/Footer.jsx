import React from 'react';
import { Download, ShieldCheck, Heart, QrCode, Sparkles, CheckCircle2, Globe, ExternalLink, Building } from 'lucide-react';
import glosindoLogo from '../assets/logo-glosindo.png';

export default function Footer({ onOpenQr }) {
  return (
    <footer className="relative bg-slate-950 text-slate-400 text-sm border-t border-slate-800/80 overflow-hidden">
      {/* Decorative ambient subtle line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-8 sm:pt-16 pb-20 md:pb-12 relative z-10">
        
        {/* Top Trust Banner */}
        <div className="mb-8 sm:mb-14 p-3.5 sm:p-8 rounded-xl sm:rounded-3xl bg-gradient-to-r from-brand-950/80 via-slate-900 to-brand-950/50 border border-brand-800/40 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-2.5 sm:gap-4 text-left">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-brand-900/60 border border-brand-700/50 flex items-center justify-center shrink-0 text-cyanAccent-400 shadow-inner">
              <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-cyanAccent-400" />
            </div>
            <div>
              <h3 className="text-xs sm:text-lg font-bold text-white tracking-tight">
                Mulai Tata Kelola Lingkungan yang Guyub & Transparan
              </h3>
              <p className="text-[10px] sm:text-sm text-slate-400 mt-0.5">
                Semua data iuran, buku kas, dan pengumuman warga tercatat rapi dalam genggaman.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center md:justify-end gap-2 sm:gap-3 shrink-0 w-full sm:w-auto">
            <a
              href="/app/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-900/90 hover:bg-brand-800 text-white text-[11px] sm:text-xs font-bold px-3 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl border border-brand-700/50 transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
            >
              <Globe className="w-3.5 h-3.5 text-cyanAccent-400 shrink-0" />
              <span>Demo Web</span>
              <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
            </a>
            <a
              href="/wargaku-ipl.apk"
              download="wargaku-ipl.apk"
              className="bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white text-[11px] sm:text-xs font-black px-3 py-2 sm:px-5 sm:py-3 rounded-lg sm:rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
            >
              <Download className="w-3.5 h-3.5 text-white shrink-0" />
              <span>Download APK</span>
            </a>
            <button
              onClick={onOpenQr}
              className="hidden md:flex bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold px-4 py-3 rounded-xl border border-slate-700 transition-all items-center gap-1.5 active:scale-95"
            >
              <QrCode className="w-4 h-4 text-cyanAccent-400" />
              <span>Scan QR</span>
            </button>
          </div>
        </div>

        {/* Main Content: Brand & Organization Attribution */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-8 sm:pb-12 border-b border-slate-800/80 items-center">
          
          {/* Brand Info & Mission (Col 1-7) */}
          <div className="md:col-span-7 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-white p-1 shadow-sm border border-slate-700 flex items-center justify-center shrink-0">
                <img 
                  src={glosindoLogo} 
                  alt="Logo Glosindo IPL" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-base sm:text-2xl font-black text-white tracking-tight leading-none">
                  GLOSINDO <span className="text-cyanAccent-400">IPL</span>
                </span>
                <p className="text-[10px] sm:text-xs text-blue-300 font-medium mt-0.5">
                  PT Global Media Pratama Solusindo
                </p>
              </div>
            </div>

            <p className="text-[11px] sm:text-sm text-slate-400 max-w-xl leading-relaxed">
              Platform mandiri untuk tata kelola iuran lingkungan (IPL), kas terbuka, kartu identitas virtual warga, dan administrasi perumahan, klaster, serta RT/RW se-Indonesia tanpa birokrasi berbelit.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2.5 pt-1">
              <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1 rounded-lg sm:rounded-full bg-slate-900 border border-slate-800 text-[9px] sm:text-[11px] text-slate-300">
                <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyanAccent-400 shrink-0" />
                <span className="truncate">Bebas Iklan</span>
              </div>
              <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1 rounded-lg sm:rounded-full bg-slate-900 border border-slate-800 text-[9px] sm:text-[11px] text-slate-300">
                <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyanAccent-400 shrink-0" />
                <span className="truncate">Kas 100% Real-Time</span>
              </div>
            </div>
          </div>

          {/* Publisher / Company Attribution Card (Col 8-12) */}
          <div className="md:col-span-5 flex justify-start md:justify-end">
            <div className="w-full sm:w-auto p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-900/95 to-brand-950/50 border border-slate-800 hover:border-brand-700/50 transition-all shadow-lg">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-cyanAccent-400 shrink-0">
                  <Building className="w-4 h-4 sm:w-5 sm:h-5 text-cyanAccent-400" />
                </div>
                <div>
                  <div className="text-[9px] sm:text-[10px] tracking-widest uppercase font-bold text-slate-400 flex items-center gap-1.5">
                    <span>Pengembang & Penyedia</span>
                  </div>
                  <div className="text-xs sm:text-base font-black text-white tracking-wide">
                    PT Global Media Pratama Solusindo
                  </div>
                  <div className="text-[10px] sm:text-xs font-semibold text-cyanAccent-300 mt-0.5">
                    Lead Developer: <span className="text-white font-bold">Adly</span>
                  </div>
                </div>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-2 leading-relaxed max-w-xs">
                Mendemokratisasi digitalisasi tata kelola perumahan dan RT/RW di seluruh Indonesia secara aman, andal, dan berkelanjutan.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-4 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-[10px] sm:text-xs text-slate-500">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent-400 shrink-0" />
            <span className="text-slate-400">Sistem Operasional Normal</span>
            <span>•</span>
            <span>© 2026 PT GLOSINDO • Developed by Adly</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400 text-center sm:text-right">
            <span>Aplikasi resmi tata kelola komplek & RT/RW se-Indonesia.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
