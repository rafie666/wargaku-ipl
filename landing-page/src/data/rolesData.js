import { Users, UserCheck, Shield, Wallet, Building2 } from 'lucide-react';

export const ROLES_DATA = [
  {
    id: 'warga',
    title: 'Warga & Penghuni',
    shortTitle: 'Warga',
    icon: Users,
    tagline: 'Praktis, Mandiri, & Selalu Terinformasi',
    summary: 'Warga komplek tidak perlu lagi menunggu didatangi penagih atau bingung mencari kuitansi fisik yang hilang.',
    points: [
      'Cek tagihan IPL bulanan kapan saja langsung dari ponsel.',
      'Bayar instan via QRIS dan Transfer Bank dengan auto-verifikasi mutasi Moota.',
      'Unduh e-kuitansi sah resmi bernomor seri unik sebagai bukti pembayaran permanen.',
      'Kartu Identitas Digital Penghuni lengkap dengan nama perumahan, blok, & nomor unit.',
      'Akses tombol darurat terhubung langsung ke pos keamanan komplek 24 jam.',
    ],
    highlight: 'Warga dapat melihat ringkasan kas lingkungan secara transparan demi akuntabilitas bersama.'
  },
  {
    id: 'rt-rw',
    title: 'Ketua RT & RW',
    shortTitle: 'Ketua RT/RW',
    icon: UserCheck,
    tagline: 'Administrasi Rapi, Pantauan Wilayah Satu Dasbor',
    summary: 'Pengurus komplek, klaster, dan RT/RW memiliki dasbor khusus untuk memantau status iuran per blok dan validasi warga.',
    points: [
      'Peta Warga interaktif untuk pantau status iuran (Lunas vs Tunggakan) per blok rumah.',
      'Sistem Approval pendaftaran warga baru & penyewa sebelum masuk ke database.',
      'Verifikasi dan terbitkan surat pengantar atau izin lingkungan secara digital.',
      'Kirim broadcast pengumuman resmi (kerja bakti, jadwal sampah, rapat) instan ke ponsel warga.',
      'Dual Mode: Pengurus yang juga penghuni dapat berganti peran hanya dengan 1 sentuhan.',
    ],
    highlight: 'Data warga komplek aman, tersinkronisasi offline-first, dan siap diakses kapan saja.'
  },
  {
    id: 'bendahara',
    title: 'Bendahara Komplek',
    shortTitle: 'Bendahara',
    icon: Wallet,
    tagline: 'Audit Finansial Akurat, Rekonsiliasi Otomatis',
    summary: 'Beban pencatatan pembukuan ratusan rumah berkurang drastis berkat rekonsiliasi mutasi otomatis.',
    points: [
      'Auto-matching mutasi bank via Moota tanpa perlu cek rekening koran manual.',
      'Buku kas otomatis bertambah saat pembayaran iuran terverifikasi.',
      'Kategorisasi pos pemasukan dan pos pengeluaran lingkungan teratur.',
      'Rekapitulasi laporan kas bulanan dengan format angka tabular rapi dan siap cetak.',
      'Audit log aktivitas keuangan lengkap untuk mencegah selisih pembukuan.',
    ],
    highlight: 'Tidak ada lagi stres pembukuan akhir bulan atau selisih nominal kas lingkungan.'
  },
  {
    id: 'admin-komplek',
    title: 'Admin Komplek & Multi-Tenant',
    shortTitle: 'Admin IT',
    icon: Building2,
    tagline: 'Tata Kelola Komplek Otonom & Fleksibel',
    summary: 'Setiap perumahan atau cluster memiliki kendali penuh atas konfigurasi dan struktur wilayahnya.',
    points: [
      'Setup master komplek, struktur RT/RW, dan daftar unit hunian mandiri.',
      'Atur pos iuran custom (keamanan, kebersihan, sosial, dana cadangan perbaikan fasum).',
      'Kelola rekening bank resmi komplek dan integrasi payment gateway.',
      'Fitur reset data komplek terisolasi tanpa mempengaruhi komplek/perumahan lain.',
      'Manajemen peran pengurus dan hak akses struktural secara terpusat.',
    ],
    highlight: 'Sistem multi-tenant menjamin privasi dan kemandirian penuh setiap kawasan perumahan.'
  },
  {
    id: 'satpam',
    title: 'Keamanan & Satpam',
    shortTitle: 'Satpam',
    icon: Shield,
    tagline: 'Keamanan Lingkungan Siap Siaga',
    summary: 'Mendukung operasional pos jaga keamanan komplek dengan transparansi jadwal dan respon darurat cepat.',
    points: [
      'Jadwal shift piket ronda dan satpam terpampang transparan di aplikasi.',
      'Notifikasi alarm darurat real-time saat warga menekan tombol bantuan darurat.',
      'Verifikasi identitas tamu atau pekerja renovasi berdasarkan nomor blok & rumah.',
      'Daftar kontak darurat terpusat (pos satpam, kepolisian, damkar, ambulans).',
    ],
    highlight: 'Penghuni komplek tenang karena tim keamanan selalu tersambung secara digital 24 jam.'
  }
];
