/**
 * SEMUA ISI WEB DIATUR DI FILE INI.
 *
 * Sebelum membagikan tautan:
 * 1. Simpan lagu sebagai `public/assets/what-if-i-call.mp3`
 * 2. Simpan foto sebagai `public/assets/foto-01.jpg` sampai `foto-12.jpg`
 * 3. Ganti isi surat pada `letter.body`
 * 4. Cek kembali tanggal di `event.iso`
 *
 * Path di bawah tetap ditulis `assets/...` karena folder `public/assets`
 * disalin apa adanya ke hasil build.
 */
const config = {
  recipient: {
    fullName: "Aresta Cia Rotexa",
    nickname: "Princess",
  },

  event: {
    // 14 Desember 2026 pukul 00.00 WIB (UTC+07:00)
    iso: "2026-12-14T00:00:00+07:00",
    // Saklar kunci tanggal.
    // false = web bisa dibuka kapan saja (untuk mengecek sekarang).
    // true  = web terkunci sampai `iso` tiba (pakai ini sebelum dibagikan).
    lockUntilEvent: false,
    dateLabel: "14 Desember 2026",
    timeLabel: "00.00 WIB",
    displayDate: "14 Desember 2026 · 00.00 WIB",
    timezoneLabel: "WIB",
  },

  song: {
    title: "What If I Call",
    path: "assets/what-if-i-call.mp3",
    volume: 0.55,
  },

  photos: [
    {
      path: "assets/foto-01.jpg",
      caption: "Dua jari, satu senyum — dan aku jatuh lagi.",
    },
    {
      path: "assets/foto-02.jpg",
      caption: "Pose yang kamu bilang biasa, padahal manisnya tidak biasa.",
    },
    {
      path: "assets/foto-03.jpg",
      caption: "Bunga di kepalamu kalah manis dari senyummu.",
    },
    {
      path: "assets/foto-04.jpg",
      caption: "Kalau bahagia punya wajah, mungkin mirip senyum ini.",
    },
    {
      path: "assets/foto-05.jpg",
      caption: "Versi lucu yang selalu berhasil membuatku tertawa.",
    },
    {
      path: "assets/foto-06.jpg",
      caption: "Dua orang, satu cerita yang kita tulis pelan-pelan.",
    },
    {
      path: "assets/foto-07.jpg",
      caption: "Ke mana pun, selama berdua, jalannya selalu terasa pulang.",
    },
    {
      path: "assets/foto-08.jpg",
      caption: "Semangatmu menular, bahkan lewat satu foto.",
    },
    {
      path: "assets/foto-09.jpg",
      caption: "Kamu terlihat serius, tapi matamu tetap hangat.",
    },
    {
      path: "assets/foto-10.jpg",
      caption: "Bunga akan layu, tapi hari ini akan kuingat lama.",
    },
    {
      path: "assets/foto-11.jpg",
      caption: "Tidak perlu sempurna; versi apa pun darimu selalu kusuka.",
    },
    {
      path: "assets/foto-12.jpg",
      caption: "Dan di foto terakhir ini, aku masih memilihmu. Lagi.",
    },
  ],

  letter: {
    // Ganti bagian ini dengan suratmu. Baris baru akan dipertahankan.
    body: `Ada hal-hal yang terlalu besar untuk diucapkan lantang, jadi kubiarkan Desember yang bercerita.

Tentang harimu yang bekerja keras, tentang tawa kecilmu yang selalu kupilih untuk kuingat, dan tentang aku yang diam-diam bersyukur pernah dipertemukan denganmu.

Aku tidak menjanjikan langit tanpa hujan. Aku hanya ingin menjadi tempat pulang yang tenang — yang mendengarkan ceritamu, menjaga lelahmu, dan tetap tinggal ketika dunia sedang tidak ramah.

Terima kasih sudah lahir, dan terima kasih sudah sampai sejauh ini. Semoga tahun ini memelukmu lebih lembut, dan setiap doa baik yang kamu simpan menemukan jalan pulang.

Selamat ulang tahun, Princess. Semoga aku masih diberi kesempatan untuk merayakanmu — tahun ini, dan tahun-tahun sesudahnya.`,
    closing: "Dengan seluruh rasa sayang,",
    signature: "— seseorang yang selalu memilihmu",
    typingSpeed: 38,
  },

  texts: {
    pageTitle: "Untuk {name} — {date}",
    metaDescription:
      "Sebuah kejutan kecil untuk {fullName} di hari ulang tahunnya.",
    previewBadge: "Mode pratinjau",

    music: {
      muteLabel: "Matikan musik",
      unmuteLabel: "Nyalakan musik",
      fallbackTitle: "Musik belum tersedia",
      fallbackText: "Kejutan tetap bisa dinikmati tanpa lagu.",
    },

    lock: {
      eyebrow: "Sebuah kejutan kecil",
      title: "Untuk {name}",
      lead: "Kejutan ini masih tersimpan rapi.",
      until: "Terbuka pada",
      note: "Sampai jumpa sebentar lagi, ya.",
      labels: {
        days: "Hari",
        hours: "Jam",
        minutes: "Menit",
        seconds: "Detik",
      },
      countdownLabel: "Hitung mundur menuju kejutan",
    },

    intro: {
      eyebrow: "{date}",
      title: "Untuk {name}",
      giftTag: "Untuk {name}",
      lead: "Ada satu kejutan kecil yang kusiapkan khusus untukmu.",
      open: "Buka",
      hint: "Nyalakan suaramu, lalu buka pelan-pelan.",
    },

    greeting: {
      eyebrow: "Hari yang istimewa",
      titleLead: "Selamat ulang tahun,",
      name: "Princess!",
      subtitle:
        "Semoga tahun ini membawa lebih banyak tawa, ketenangan, dan hal-hal baik yang kamu tunggu.",
      next: "Lanjut",
      badgeNumber: "14",
      badgeMonth: "DES",
    },

    candles: {
      eyebrow: "Satu permohonan kecil",
      title: "Tiup lilinnya, ya",
      lead: "Pejamkan mata sebentar, buat satu harapan, lalu tiup lilinnya.",
      blow: "Tiup",
      tapHint: "Ketuk lilinnya satu per satu, atau tiup semuanya sekaligus.",
      wishTitle: "Semoga harapanmu terkabul",
      wishText: "Aku ikut mendoakan semua hal baik itu datang kepadamu.",
      next: "Lanjut",
      cakeLabel: "Kue ulang tahun dengan tiga lilin",
      candleLabel: "Padamkan lilin {index}",
    },

    gallery: {
      eyebrow: "Galeri kenangan",
      title: "Kepingan yang kusimpan",
      lead: "Ketuk satu foto untuk melihatnya lebih dekat.",
      next: "Lanjut",
      photoAlt: "Kenangan",
      counter: "dari",
      fallbackTitle: "Foto menyusul",
      fallbackText: "Kenangan ini sedang disiapkan.",
      closeLabel: "Tutup foto",
      dialogLabel: "Foto kenangan",
      openLabel: "Perbesar kenangan {index}",
    },

    letter: {
      eyebrow: "Sedikit lebih dekat",
      title: "Surat kecil untukmu",
      greeting: "{fullName},",
      hint: "Ketuk surat untuk menampilkan semuanya.",
      typingLabel: "Surat sedang ditulis",
      next: "Lanjut",
      screenLabel: "Surat untuk {name}",
    },

    finale: {
      eyebrow: "Kejutan terakhir",
      title: "Satu kejutan lagi",
      lead: "Karena satu hari yang manis belum cukup.",
      couponKicker: "Kupon spesial",
      couponTitle: "Makan malam bareng",
      couponSubtitle: "untuk dua orang",
      couponDetail: "Kapan saja kamu mau. Aku yang traktir.",
      couponValidity: "Berlaku selamanya",
      couponCode: "PRINCESS · 141226",
      claim: "Ambil kupon",
      claimed: "Kupon sudah diambil",
      claimedNote: "Simpan baik-baik, ya. Aku menagihnya nanti.",
      stamp: "Untuk {name}",
      restart: "Ulangi dari awal",
      couponLabel: "Kupon makan malam untuk dua orang",
    },
  },
};

export default config;
