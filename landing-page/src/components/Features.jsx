import React, { useState } from 'react';
import { 
  Building2, 
  RefreshCw, 
  UserCheck, 
  MapPin, 
  Eye, 
  ShieldAlert, 
  CheckCircle,
  X,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const FEATURE_LIST = [
  {
    id: 'multi-komplek',
    icon: Building2,
    iconBg: 'bg-brand-50 text-brand-700 border-brand-200',
    title: 'Multi-Tenant Komplek',
    fullTitle: 'Multi-Tenant Komplek Seluruh Indonesia',
    desc: 'Setiap perumahan, klaster, apartemen, atau RT/RW memiliki database terisolasi aman. Pengurus komplek dapat mengelola pos iuran, rekening bank, dan struktur RT/RW sendiri secara mandiri tanpa campur aduk dengan lingkungan lain.',
    badge: 'Multi-Tenant Mandiri',
    points: [
      'Database terisolasi aman per klaster atau RT/RW.',
      'Bebas atur pos iuran (kebersihan, satpam, kas sosial).',
      'Multi-rekening bank perumahan resmi.'
    ]
  },
  {
    id: 'moota-payment',
    icon: RefreshCw,
    iconBg: 'bg-cyanAccent-50 text-cyanAccent-600 border-cyanAccent-200',
    title: 'Auto-Mutasi Bank & QRIS',
    fullTitle: 'Auto-Verifikasi Mutasi Bank & QRIS Moota',
    desc: 'Terintegrasi langsung dengan payment gateway & Moota. Bukti transfer bank dan QRIS dicek otomatis secara real-time—tanpa bendahara harus mengecek mutasi m-banking manual satu per satu.',
    badge: 'Auto-Check Moota',
    points: [
      'QRIS statis & dinamis didukung semua bank & e-wallet.',
      'Matching nominal otomatis dalam hitungan detik.',
      'Kuitansi digital sah terbit seketika setelah lunas.'
    ]
  },
  {
    id: 'approval-warga',
    icon: UserCheck,
    iconBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    title: 'Registrasi & Approval',
    fullTitle: 'Registrasi Mandiri & Sistem Approval Bertingkat',
    desc: 'Warga baru atau penyewa kontrakan dapat mendaftar mandiri lewat ponsel. Akun otomatis masuk antrean verifikasi pengurus RT/RW sebelum memperoleh akses data komplek.',
    badge: 'Verifikasi Bertingkat',
    points: [
      'Pendaftaran mudah via nomor HP dari aplikasi.',
      'Persetujuan langsung oleh Ketua RT / RW.',
      'Pemisahan hak akses pemilik rumah vs penyewa.'
    ]
  },
  {
    id: 'peta-warga',
    icon: MapPin,
    iconBg: 'bg-amber-50 text-amber-700 border-amber-200',
    title: 'Peta Warga & Blok',
    fullTitle: 'Peta Warga & Status Unit Interaktif',
    desc: 'Visualisasi denah blok rumah secara interaktif. Ketahui status kepemilikan (Pemilik vs Penyewa, Dihuni vs Kosong) serta filter instan siapa yang sudah lunas dan menunggak iuran.',
    badge: 'Peta Spasial Blok',
    points: [
      'Visualisasi peta blok perumahan berwarna.',
      'Filter cepat: Lunas vs Belum Bayar bulan ini.',
      'Data penghuni lengkap per nomor rumah.'
    ]
  },
  {
    id: 'transparency',
    icon: Eye,
    iconBg: 'bg-sky-50 text-sky-700 border-sky-200',
    title: 'Kas Lingkungan Terbuka',
    fullTitle: 'Transparansi Kas Lingkungan 100% Riil',
    desc: 'Semua pemasukan iuran sampah, keamanan, dan perbaikan fasum tercatat di buku kas terbuka. Laporan keuangan disajikan dengan angka tabular rapi dan dapat diunduh kapan saja oleh warga.',
    badge: 'Kas Terbuka 100%',
    points: [
      'Arus kas masuk & keluar tercatat otomatis real-time.',
      'Format angka tabular rapi tanpa selisih.',
      'Laporan keuangan bisa dicek dan diunduh warga.'
    ]
  },
  {
    id: 'virtual-id-darurat',
    icon: ShieldAlert,
    iconBg: 'bg-rose-50 text-rose-700 border-rose-200',
    title: 'ID Warga & Darurat',
    fullTitle: 'Kartu Digital Warga & Respon Darurat 24 Jam',
    desc: 'ID digital penghuni berformat standar blok/unit untuk akses tamu dan pos satpam. Dilengkapi panic button darurat terhubung langsung ke ponsel petugas jaga 24 jam.',
    badge: 'Respon Cepat 24 Jam',
    points: [
      'Kartu identitas digital dengan QR code unit rumah.',
      'Tombol darurat satu sentuhan ke pos satpam.',
      'Kontak penting ambulans, damkar, dan kepolisian.'
    ]
  },
];

export default function Features() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <section id="fitur" className="py-10 sm:py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-1.5 sm:space-y-3">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-800 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            Fitur Utama Aplikasi
          </div>
          <h2 className="text-lg sm:text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Tata Kelola Lingkungan Modern & Transparan
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Ketuk salah satu kartu di bawah untuk melihat rincian detail fitur:
          </p>
        </div>

        {/* Features Grid - 2 Columns on Mobile, 3 Columns on Desktop (Simple, No Wall of Text) */}
        <div className="mt-6 sm:mt-12 grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-5">
          {FEATURE_LIST.map((feat) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={feat.id}
                onClick={() => setSelectedFeature(feat)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') setSelectedFeature(feat); }}
                className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-soft border border-slate-200/80 hover:border-brand-500 hover:shadow-elevated transition-all duration-200 cursor-pointer active:scale-[0.98] flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <div className={`w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl flex items-center justify-center border shadow-xs group-hover:scale-105 transition-transform ${feat.iconBg}`}>
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-[8px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 truncate max-w-[85px] sm:max-w-none">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-base font-bold text-slate-900 group-hover:text-brand-700 transition-colors leading-tight">
                    {feat.title}
                  </h3>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-xs font-semibold text-brand-700">
                  <span>Lihat Detail</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Feature Detail Modal Pop-Up */}
      {selectedFeature && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => setSelectedFeature(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-150 text-left max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedFeature(null)}
              className="absolute top-3.5 right-3.5 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Tutup Detail"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-3 mb-4 pr-8">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border shrink-0 ${selectedFeature.iconBg}`}>
                {React.createElement(selectedFeature.icon, { className: 'w-5 h-5 sm:w-6 sm:h-6' })}
              </div>
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-brand-50 text-brand-800 border border-brand-200">
                  {selectedFeature.badge}
                </span>
                <h3 className="text-sm sm:text-lg font-bold text-slate-900 mt-1 leading-snug">
                  {selectedFeature.fullTitle}
                </h3>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {selectedFeature.desc}
            </p>

            {/* Key Points */}
            <div className="space-y-1.5 mb-5 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
              <div className="text-[11px] font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                <span>Keunggulan Fitur:</span>
              </div>
              {selectedFeature.points.map((pt, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            {/* Modal Bottom CTA */}
            <button
              onClick={() => setSelectedFeature(null)}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs text-center transition-colors"
            >
              Tutup Rincian
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
