import React, { useState } from 'react';
import { Download, FolderDown, ShieldAlert, CheckCircle2, ShieldCheck, X, ArrowRight, Info } from 'lucide-react';

const STEPS = [
  {
    step: '1',
    title: 'Unduh File APK',
    shortDesc: 'Download paket instalasi wargaku-ipl.apk (~92.2 MB)',
    fullDesc: 'Tekan tombol "Download APK" di website ini. Tunggu hingga proses unduhan file wargaku-ipl.apk (~92.2 MB) selesai di browser ponsel Anda.',
    icon: Download,
    tip: 'Penyimpanan ponsel hanya membutuhkan ruang sekitar ~120 MB.',
    actionLabel: 'Mulai Download APK',
    actionHref: '/wargaku-ipl.apk',
    isDownload: true,
  },
  {
    step: '2',
    title: 'Buka File Unduhan',
    shortDesc: 'Buka notifikasi unduhan atau folder Download di HP',
    fullDesc: 'Buka panel notifikasi HP Anda lalu ketuk file yang baru diunduh, atau temukan file di aplikasi File Saya / Pengelola File > Unduhan (Downloads).',
    icon: FolderDown,
    tip: 'Nama file resmi: wargaku-ipl.apk',
  },
  {
    step: '3',
    title: 'Izinkan Sumber Ini',
    shortDesc: 'Aktifkan izin instalasi mandiri aman di setelan Android',
    fullDesc: 'Jika muncul dialog keamanan standar Android "Untuk keamanan ponsel Anda...", ketuk Setelan (Settings) lalu aktifkan sakelar "Izinkan dari sumber ini".',
    icon: ShieldAlert,
    tip: 'Ini adalah dialog verifikasi izin instalasi mandiri resmi di Android.',
  },
  {
    step: '4',
    title: 'Pasang & Selesai',
    shortDesc: 'Tekan Pasang dan buka aplikasi GLOSINDO IPL',
    fullDesc: 'Tekan "Instal" lalu tunggu beberapa detik hingga selesai. Buka GLOSINDO IPL dan masuk menggunakan akun atau daftarkan komplek Anda.',
    icon: CheckCircle2,
    tip: 'Dapat digunakan untuk berbagai komplek dan perumahan di Indonesia.',
  },
];

export default function InstallGuide() {
  const [selectedStep, setSelectedStep] = useState(null);

  return (
    <section id="panduan" className="py-10 sm:py-20 bg-slate-50 relative border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-1.5 sm:space-y-3">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-800 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            Panduan Pemasangan
          </div>
          <h2 className="text-lg sm:text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Cara Mudah Pasang Aplikasi di HP Android
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Ketuk langkah di bawah untuk melihat rincian instruksi dan petunjuk izin:
          </p>
        </div>

        {/* 4 Step Cards - 2 Columns on Mobile, 4 Columns on Desktop (Simple, Clickable) */}
        <div className="mt-6 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                onClick={() => setSelectedStep(s)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') setSelectedStep(s); }}
                className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-soft border border-slate-200/80 hover:border-brand-500 hover:shadow-elevated transition-all duration-200 cursor-pointer active:scale-[0.98] flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-brand-700 text-white flex items-center justify-center font-black text-xs sm:text-lg shadow-xs group-hover:scale-105 transition-transform">
                      {s.step}
                    </div>
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center border border-brand-100">
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>

                  <h3 className="text-xs sm:text-base font-bold text-slate-900 group-hover:text-brand-700 transition-colors leading-tight">
                    {s.title}
                  </h3>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-xs font-semibold text-brand-700">
                  <span>Buka Panduan</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Security Reassurance Mini Bar */}
        <div className="mt-6 sm:mt-12 bg-white border border-brand-200/80 rounded-xl sm:rounded-2xl p-3 sm:p-5 flex items-center justify-between gap-3 shadow-soft">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-brand-700 text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6 text-cyanAccent-300" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">100% Aman & Bebas Iklan</h4>
              <p className="text-[10px] sm:text-xs text-slate-500">Rilis resmi PT Global Media Pratama Solusindo.</p>
            </div>
          </div>
          <a
            href="/wargaku-ipl.apk"
            download="wargaku-ipl.apk"
            className="bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-bold text-[10px] sm:text-xs px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg shadow-xs transition-all shrink-0 flex items-center gap-1.5"
          >
            <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Download APK</span>
          </a>
        </div>

      </div>

      {/* Step Detail Modal Pop-Up */}
      {selectedStep && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setSelectedStep(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-150 text-left max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedStep(null)}
              className="absolute top-3.5 right-3.5 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Tutup Panduan"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-3 mb-4 pr-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-brand-700 text-white flex items-center justify-center font-black text-sm sm:text-xl shadow shrink-0">
                Langkah {selectedStep.step}
              </div>
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-brand-50 text-brand-800 border border-brand-200">
                  Panduan Android
                </span>
                <h3 className="text-sm sm:text-lg font-bold text-slate-900 mt-1 leading-snug">
                  {selectedStep.title}
                </h3>
              </div>
            </div>

            {/* Detailed Instructions */}
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
              {selectedStep.fullDesc}
            </p>

            {/* Tip Box */}
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl mb-5 flex items-start gap-2 text-amber-900 text-xs">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-semibold">Catatan penting: </strong>
                <span>{selectedStep.tip}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2">
              {selectedStep.isDownload ? (
                <a
                  href={selectedStep.actionHref}
                  download="wargaku-ipl.apk"
                  className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 rounded-xl text-xs text-center flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{selectedStep.actionLabel}</span>
                </a>
              ) : null}
              <button
                onClick={() => setSelectedStep(null)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-xs text-center transition-colors"
              >
                Tutup Panduan
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
