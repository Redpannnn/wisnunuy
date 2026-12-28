// ==================== DATA UNDANGAN ====================
// Semua teks, tanggal, foto, rekening, dan cerita diatur dari file ini.
export const WEDDING_DATA = {
  couple: {
    groom: {
      firstName: "Wisnu",
      fullName: "I Made Wisnu Ari Mahendra",
      parent: "Putra dari",
      parentNames: "Bapak Ipda I Ketut Bawa & Ibu Ni luh Ciri Waci",
      photo: "https://raw.githubusercontent.com/Redpannnn/memoraa-upload/main/uploads/wisnu-nuy/20261227-234049-4xjb.jpg",
    },
    bride: {
      firstName: "Nuy",
      fullName: "Nur Syaida Umma S.Ak",
      parent: "Putri dari",
      parentNames: "Bapak Maman D & Ibu Wiwi Aryani",
      photo: "https://raw.githubusercontent.com/Redpannnn/memoraa-upload/main/uploads/wisnu-nuy/20261227-234036-gerz.jpg",
    },
  },
  // Foto besar di slide sambutan (slide 2, setelah undangan dibuka).
  mainPhoto: "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/4.jpeg",
  // Musik latar (mulai otomatis saat undangan dibuka).
  music: "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/janjisuci.mp3",
  event: {
    // Countdown diarahkan ke mulai acara Akad (Jum'at, 8 Januari 2027, 09.00 WIB).
    date: new Date("2027-01-03T10:00:00+07:00"),
    // Tanggal utama undangan = tanggal Resepsi (dipakai di cover & slide sambutan).
    dayName: "Minggu",
    dateStr: "3 Januari 2027",
    akad: {
      dayName: "Minggu",
      dateStr: "3 Januari 2027",
      time: "10.00 - Selesai",
      venue: "Rumah Mempelai Wanita",
      address: "M Khafi 1 Gg. keranji RT 06 RW 06, No.6B",
    },
    resepsi: {
      time: "11.00 - Selesai",
      venue: "Kediaman Mempelai Wanita",
      address: "M Khafi 1 Gg. keranji RT 06 RW 06, No.6B",
    },
  },
  guest: {
    name: "Tamu Undangan",
  },
  accounts: [
    { bank: "BCA", number: "2370374239", name: "Nur Syaida Umma S.Ak" },
    { bank: "BRI", number: "053801137859505", name: "I Made Wisnu Ari Mahendra" },
  ],
  gallery: [
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/1.jpeg",
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/2.jpeg",
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/3.jpeg",
    "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/OPIK-ANDIN/4.jpeg",
  ],
  // Slide "Our Story" — muncul setelah slide Countdown.
  loveStory: {
    label: "Our Story",
    title: "Love Story",
    items: [
      {
        title: "Sebuah Perjalanan",
        text: "Kami tidak pernah menyangka bahwa pertemuan sederhana di tahun 2018 menjadi awal dari sebuah perjalanan panjang yang membawa kami sampai di titik ini. Perjalanan kami tidak selalu mudah, namun setiap langkah membawa kami semakin dekat. Kami belajar bahwa cinta bukan tentang kesempurnaan, melainkan tentang menerima dan bertahan. Dan hari ini kami memilih untuk saling menggenggam lebih erat dalam sebuah ikatan yang abadi.",
      },
    ],
  },
};
